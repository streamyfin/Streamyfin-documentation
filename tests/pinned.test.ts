import {expect, test} from 'bun:test';
import {fetchRef, reader, type RepoName} from '../scripts/lib/repos';
import {missing, readSources, readVersions} from '../scripts/lib/sources';

// The first run downloads both repositories, about 80 MB
const TIMEOUT = 120_000;
const repos: RepoName[] = ['app', 'plugin'];

function entries(repo: RepoName, ref?: 'develop'): string[] {
  const pages = Object.values(readSources()).filter((page) => page.ref === ref);
  return [...new Set(pages.flatMap((page) => page[repo] ?? []))];
}

test.each(repos)(
  'every source of the %s exists at the pinned tag',
  (repo) => {
    const tag = readVersions()[repo];
    expect(missing(reader(repo), tag, entries(repo))).toEqual([]);
  },
  TIMEOUT,
);

// A rename on develop must not block an unrelated documentation change
test.each(repos)(
  'a source of the %s that left develop is only a warning',
  (repo) => {
    const followed = entries(repo, 'develop');
    if (followed.length === 0) return;
    fetchRef(repo, 'develop');
    for (const entry of missing(reader(repo), 'develop', followed)) {
      console.warn(`${repo}: ${entry} is no longer on develop`);
    }
  },
  TIMEOUT,
);
