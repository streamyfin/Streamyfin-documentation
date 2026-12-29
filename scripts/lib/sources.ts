import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
import {Glob} from 'bun';
import {parse} from 'yaml';
import {fetchRef, reader, type Reader, type RepoName} from './repos';

const CHECKS = ['code', 'build', 'tv', 'server', 'stores', 'people'] as const;
const FIELDS = ['ref', 'app-version', 'app', 'plugin', 'check'];

export type Check = (typeof CHECKS)[number];
export type PageSources = {
  /** Set on pages that follow the branch instead of the pinned tag. */
  ref?: 'develop';
  /** Set on pages written for a newer app than the pinned one. */
  'app-version'?: string;
  app?: string[];
  plugin?: string[];
  check: Check[];
};

const root = join(import.meta.dir, '../..');

function validate(page: string, entry: Record<string, unknown>): PageSources {
  const fail = (reason: string): never => {
    throw new Error(`sources.yml, ${page}: ${reason}`);
  };
  for (const field of Object.keys(entry ?? {})) {
    if (!FIELDS.includes(field)) fail(`unknown field "${field}"`);
  }
  const {ref, check, 'app-version': version} = entry ?? {};
  if (ref !== undefined && ref !== 'develop') {
    fail(`ref can only be "develop", not "${ref}"`);
  }
  if (version !== undefined && ref) {
    fail(`a page that follows ${ref} has no app-version`);
  }
  if (
    version !== undefined &&
    !(typeof version === 'string' && /^v\d+\.\d+\.\d+$/.test(version))
  ) {
    fail(`app-version must be a tag of the app, not "${version}"`);
  }
  for (const repo of ['app', 'plugin']) {
    const paths = entry?.[repo];
    if (paths !== undefined && !Array.isArray(paths)) {
      fail(`"${repo}" must be a list of files`);
    }
  }
  if (!Array.isArray(check) || check.length === 0) {
    return fail('"check" must say how the page was checked');
  }
  for (const name of check) {
    if (!CHECKS.includes(name)) fail(`unknown check "${name}"`);
  }
  return entry as PageSources;
}

/** Reads sources.yml, one entry per page. */
export function readSources(
  file = join(root, 'sources.yml'),
): Record<string, PageSources> {
  const pages = parse(readFileSync(file, 'utf8')) as Record<
    string,
    Record<string, unknown>
  >;
  return Object.fromEntries(
    Object.entries(pages).map(([page, entry]) => [page, validate(page, entry)]),
  );
}

/** Page identifiers, such as "app/connect", sorted. */
export function listPages(docsDir = join(root, 'docs')): string[] {
  return [...new Glob('**/*.{md,mdx}').scanSync(docsDir)]
    .map((file) => file.replace(/\.mdx?$/, ''))
    .sort();
}

export function readPage(id: string, docsDir = join(root, 'docs')): string {
  const file = join(docsDir, `${id}.md`);
  return readFileSync(existsSync(file) ? file : `${file}x`, 'utf8');
}

/** Whether a page is translated. The other ones stay in English everywhere. */
export function isTranslated(id: string): boolean {
  return /^(app|plugin)\//.test(id) && id !== 'plugin/yaml-reference';
}

/** What a translation must keep as it is: links, images and code blocks. */
export function fixedParts(page: string): string[] {
  const fences = /^[ \t]*(```+|~~~+)[\s\S]*?^[ \t]*\1/gm;
  const text = page.replace(fences, '');
  return [
    ...(page.match(fences) ?? []),
    ...[...text.matchAll(/\]\(([^)\s]+)/g)].map(([, target]) => target),
    ...[...text.matchAll(/<(https?:[^>]+)>/g)].map(([, target]) => target),
    // Where reference links go: "[name]: target", but not "[^1]: footnote"
    ...[...text.matchAll(/^[ \t]*\[(?!\^)[^\]]+\]:\s*([^\s<]\S*)/gm)].map(
      ([, target]) => target,
    ),
  ].sort();
}

type SidebarItem = {
  type?: string;
  id?: string;
  items?: unknown;
  link?: {type: string; id?: string} | null;
};

/** The page identifiers of every sidebar, with categories flattened. */
export function sidebarIds(sidebars: SidebarsConfig): string[] {
  const ids = (item: string | SidebarItem): string[] => {
    if (typeof item === 'string') return [item];
    if (item.type === 'doc') return [item.id as string];
    if (item.type !== 'category') return [];
    const own = item.link?.type === 'doc' ? [item.link.id as string] : [];
    return [...own, ...(item.items as SidebarItem[]).flatMap(ids)];
  };
  return Object.values(sidebars).flatMap((items) =>
    (items as SidebarItem[]).flatMap(ids),
  );
}

/** Splits "en.json#home.settings" into the file and the key inside it. */
export function splitEntry(entry: string): {path: string; key?: string} {
  const [path, key] = entry.split('#');
  return key ? {path, key} : {path};
}

/** The text a source entry points to: a whole file, or one part of a JSON file. */
export function readEntry(
  read: Reader,
  ref: string,
  entry: string,
): string | null {
  const {path, key} = splitEntry(entry);
  const text = read(ref, path);
  if (text === null || !key) return text;
  const value = key
    .split('.')
    .reduce((node, name) => node?.[name], JSON.parse(text));
  return value === undefined ? null : JSON.stringify(value);
}

/** The entries that do not exist at a ref. */
export function missing(read: Reader, ref: string, entries: string[]): string[] {
  return entries.filter((entry) => readEntry(read, ref, entry) === null);
}

/** What to look at in the sources that follow develop. It never throws. */
export function developWarnings(
  repo: RepoName,
  entries: string[],
  download = fetchRef,
  read = reader(repo),
): string[] {
  if (entries.length === 0) return [];
  try {
    download(repo, 'develop');
    return missing(read, 'develop', entries).map(
      (entry) => `${repo}: ${entry} is no longer on develop`,
    );
  } catch (error) {
    return [`${repo}: develop was not checked. ${(error as Error).message}`];
  }
}

type Versions = Record<RepoName, string>;

export function readVersions(): Versions {
  return JSON.parse(readFileSync(join(root, 'pinned-versions.json'), 'utf8'));
}

/** The version of a repository that a page describes. */
export function pageVersion(
  page: PageSources,
  repo: RepoName,
  pinned: Versions = readVersions(),
): string {
  if (page.ref) return page.ref;
  return (repo === 'app' && page['app-version']) || pinned[repo];
}
