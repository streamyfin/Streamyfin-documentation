import {expect, test} from 'bun:test';
import {reader, type RepoName} from '../scripts/lib/repos';
import {
  developWarnings,
  missing,
  readSources,
  readVersions,
} from '../scripts/lib/sources';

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

// The state of develop must not block a documentation change or a deployment
test.each(repos)(
  'a source of the %s that left develop is only a warning',
  (repo) => {
    for (const warning of developWarnings(repo, entries(repo, 'develop'))) {
      console.warn(warning);
    }
  },
  TIMEOUT,
);

test('a develop branch that cannot be downloaded is only a warning', () => {
  const offline = () => {
    throw new Error('no network');
  };
  expect(developWarnings('app', ['README.md'], offline)).toEqual([
    'app: develop was not checked. no network',
  ]);
});

test('a develop file that no longer parses is only a warning', () => {
  const broken = () => '{broken';
  expect(
    developWarnings('app', ['en.json#login'], () => {}, broken),
  ).toEqual([expect.stringContaining('app: develop was not checked.')]);
});
