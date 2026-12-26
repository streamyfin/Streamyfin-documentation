// Every Monday, looks for pages to review and keeps one issue about them.
import {readFileSync} from 'node:fs';
import {type Impact, impact} from './impact';
import {
  fetchRef,
  reader,
  type Reader,
  type RepoName,
  SLUGS,
} from './lib/repos';
import {
  missing,
  type PageSources,
  readSources,
  readVersions,
} from './lib/sources';

const LABEL = 'watch';

type Release = {
  repo: RepoName;
  pinned: string;
  latest: string;
  pages: Impact[];
};
type Gone = {page: string; gone: string[]};
type BrokenLink = {place: string; url: string; reason: string};

export type Report = {
  releases: Release[];
  developMissing: Gone[];
  links: BrokenLink[];
};

/** Runs gh with a text on its input, and returns what it prints. */
type Gh = (args: string[], input?: string) => string;

/** The latest version and the pages it touches, empty when it is the pinned one. */
export function newRelease(
  read: Reader,
  repo: RepoName,
  pinned: string,
  latest: string,
  sources: Record<string, PageSources>,
): Release[] {
  if (latest === pinned) return [];
  const pages = impact(read, pinned, latest, sources, repo);
  return [{repo, pinned, latest, pages}];
}

/** The pages that follow develop and cite a file it no longer has. */
export function goneFromDevelop(
  read: Reader,
  repo: RepoName,
  sources: Record<string, PageSources>,
): Gone[] {
  return Object.entries(sources)
    .filter(([, {ref}]) => ref === 'develop')
    .map(([page, {[repo]: entries = []}]) => ({
      page,
      gone: missing(read, 'develop', entries),
    }))
    .filter(({gone}) => gone.length > 0);
}

/** The broken links of a lychee report in JSON. */
export function brokenLinks(json: string): BrokenLink[] {
  type Links = Record<
    string,
    {url: string; status: {text: string}; span?: {line: number}}[]
  >;
  const report = JSON.parse(json) as {error_map: Links; timeout_map: Links};
  return [report.error_map, report.timeout_map].flatMap((links) =>
    Object.entries(links).flatMap(([file, found]) =>
      found.map(({url, status, span}) => ({
        place: span ? `${file}:${span.line}` : file,
        url,
        reason: status.text,
      })),
    ),
  );
}

const code = (text: string) => `\`${text}\``;
const line = (page: string, entries: string[]) =>
  `- ${code(page)}: ${entries.map(code).join(', ')}`;

function releaseText({repo, pinned, latest, pages}: Release): string {
  const changes = `https://github.com/${SLUGS[repo]}/compare/${pinned}...${latest}`;
  const list = pages.map(({page, changed}) => line(page, changed)).join('\n');
  return `## The ${repo} is at ${latest}

The pages describe ${pinned}, [see what changed](${changes}). ${
    list
      ? `These ones were written from files that changed since:\n\n${list}`
      : 'No page was written from a file that changed since.'
  }

Once they are right for the new version, set \`${repo}\` to \`${latest}\` in \`pinned-versions.json\`.`;
}

/** The text of the issue, null when there is nothing to review. */
export function renderIssue(report: Report): string | null {
  const parts = report.releases.map(releaseText);
  if (report.developMissing.length > 0) {
    const list = report.developMissing.map(({page, gone}) => line(page, gone));
    parts.push(
      `## Files that left develop\n\nThese pages cite files that are gone:\n\n${list.join('\n')}`,
    );
  }
  if (report.links.length > 0) {
    const list = report.links.map(
      ({place, url, reason}) => `- ${code(place)}: ${url} (${reason})`,
    );
    parts.push(`## Links that do not answer\n\n${list.join('\n')}`);
  }
  if (parts.length === 0) return null;
  return `${parts.join('\n\n')}\n\nThis text is rewritten every Monday, so write your notes in a comment.`;
}

/** Opens the issue, rewrites the one already open, or closes it when all is done. */
export function publish(body: string | null, gh: Gh): string {
  // Only the issue of this workflow: someone may use the label on their own
  const open = gh([
    'issue',
    'list',
    '--app',
    'github-actions',
    '--label',
    LABEL,
    '--json',
    'number',
    '--jq',
    '.[0].number // empty',
  ]);
  if (body === null) {
    if (!open) return 'Nothing to report';
    gh(['issue', 'close', open, '--comment', 'Nothing is left to review.']);
    return `Nothing to report, issue ${open} closed`;
  }
  if (open) {
    gh(['issue', 'edit', open, '--body-file', '-'], body);
    return `Issue ${open} updated`;
  }
  gh(['label', 'create', LABEL, '--force', '--color', '9334E9']);
  return gh(
    [
      'issue',
      'create',
      '--title',
      'Documentation to review',
      '--label',
      LABEL,
      '--body-file',
      '-',
    ],
    body,
  );
}

const runGh: Gh = (args, input = '') => {
  const {exitCode, stdout, stderr} = Bun.spawnSync(['gh', ...args], {
    stdin: Buffer.from(input),
  });
  if (exitCode !== 0) {
    throw new Error(`gh ${args.slice(0, 2).join(' ')} failed. ${stderr}`);
  }
  return stdout.toString().trim();
};

if (import.meta.main) {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const [linkReport, ...rest] = args.filter((arg) => arg !== '--dry-run');
  // The issue is not touched without the links: it would lose them
  if (rest.length > 0 || (linkReport ? linkReport.startsWith('-') : !dryRun)) {
    console.error(`Usage: bun run watch --dry-run [lychee report in JSON]
       bun run watch <lychee report in JSON>, to update the issue`);
    process.exit(2);
  }
  try {
    const sources = readSources();
    const versions = readVersions();
    const report: Report = {
      releases: [],
      developMissing: [],
      links: linkReport ? brokenLinks(readFileSync(linkReport, 'utf8')) : [],
    };
    for (const repo of ['app', 'plugin'] as const) {
      const read = reader(repo);
      const latest = runGh([
        'api',
        `repos/${SLUGS[repo]}/releases/latest`,
        '--jq',
        '.tag_name',
      ]);
      report.releases.push(
        ...newRelease(read, repo, versions[repo], latest, sources),
      );
      // The cached copy may be from another day
      fetchRef(repo, 'develop');
      report.developMissing.push(...goneFromDevelop(read, repo, sources));
    }
    const body = renderIssue(report);
    console.log(dryRun ? (body ?? 'Nothing to report') : publish(body, runGh));
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}
