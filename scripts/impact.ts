// Lists the pages to review before moving pinned-versions.json to another version.
import {fetchRef, reader, type Reader, type RepoName} from './lib/repos';
import {
  type PageSources,
  readEntry,
  readSources,
  readVersions,
} from './lib/sources';

export type Impact = {page: string; changed: string[]};

/**
 * The pages whose sources differ between two versions of a repository. A page
 * with its own app-version is compared from there.
 */
export function impact(
  read: Reader,
  from: string,
  to: string,
  sources: Record<string, PageSources>,
  repo: RepoName,
): Impact[] {
  return Object.entries(sources)
    .filter(([, page]) => page.ref !== 'develop')
    .map(([id, page]) => {
      const own = (repo === 'app' && page['app-version']) || from;
      return {
        page: id,
        changed: (page[repo] ?? []).filter(
          (entry) => readEntry(read, own, entry) !== readEntry(read, to, entry),
        ),
      };
    })
    .filter(({changed}) => changed.length > 0);
}

if (import.meta.main) {
  const [repo, tag, ...rest] = process.argv.slice(2);
  if ((repo !== 'app' && repo !== 'plugin') || !tag || rest.length > 0) {
    console.error('Usage: bun run impact <app|plugin> <tag>');
    process.exit(2);
  }
  try {
    fetchRef(repo, tag);
    const from = readVersions()[repo];
    const pages = impact(reader(repo), from, tag, readSources(), repo);
    for (const {page, changed} of pages) {
      console.log(`${page}: ${changed.join(', ')}`);
    }
    console.log(`${pages.length} page(s) to review`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}
