import {expect, test} from 'bun:test';
import {reader, type RepoName} from '../scripts/lib/repos';
import {
  developWarnings,
  missing,
  pageVersion,
  readSources,
  readVersions,
} from '../scripts/lib/sources';

// The first run downloads both repositories, about 80 MB
const TIMEOUT = 120_000;
const repos: RepoName[] = ['app', 'plugin'];

const sources = Object.entries(readSources());
const entries = (repo: RepoName) => [
  ...new Set(
    sources.flatMap(([, page]) => (page.ref ? (page[repo] ?? []) : [])),
  ),
];

test.each(repos)(
  'every source of the %s exists at the version its page describes',
  (repo) => {
    const gone = sources
      .filter(([, page]) => !page.ref)
      .flatMap(([id, page]) =>
        missing(reader(repo), pageVersion(page, repo), page[repo] ?? []).map(
          (entry) => `${id}: ${entry}`,
        ),
      );
    expect(gone).toEqual([]);
  },
  TIMEOUT,
);

test('app-version is gone once pinned-versions.json is at that version', () => {
  const {app} = readVersions();
  const done = sources.filter(([, page]) => page['app-version'] === app);
  expect(done.map(([id]) => id)).toEqual([]);
});

// The state of develop must not block a documentation change or a deployment
test.each(repos)(
  'a source of the %s that left develop is only a warning',
  (repo) => {
    for (const warning of developWarnings(repo, entries(repo))) {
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
