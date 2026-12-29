import {expect, test} from 'bun:test';
import {join} from 'node:path';
import {impact} from '../scripts/impact';
import type {Reader} from '../scripts/lib/repos';
import type {PageSources} from '../scripts/lib/sources';

const files: Record<string, Record<string, string>> = {
  old: {
    'a.ts': '1',
    'b.ts': '1',
    'gone.ts': '1',
    'en.json': '{"home":{"settings":{"x":1}},"other":1}',
  },
  new: {
    'a.ts': '2',
    'b.ts': '1',
    'en.json': '{"home":{"settings":{"x":1}},"other":2}',
  },
};
const read: Reader = (ref, path) => files[ref][path] ?? null;
const sources: Record<string, PageSources> = {
  'app/one': {app: ['a.ts', 'b.ts'], check: ['code']},
  'app/two': {app: ['en.json#home.settings'], check: ['code']},
  'app/three': {app: ['gone.ts'], check: ['code']},
  'app/four': {app: ['en.json#other'], check: ['code']},
  'plugin/one': {plugin: ['a.ts'], check: ['code']},
  'contribute/app': {ref: 'develop', app: ['a.ts'], check: ['code']},
};
const result = () => impact(read, 'old', 'new', sources, 'app');
const pages = () => result().map(({page}) => page);

test('a changed file lists its page, an unchanged one does not', () => {
  expect(result()).toContainEqual({page: 'app/one', changed: ['a.ts']});
});

test('a JSON file changed outside the cited key is not a change', () => {
  expect(pages()).not.toContain('app/two');
});

test('a change inside the cited key lists its page', () => {
  expect(result()).toContainEqual({
    page: 'app/four',
    changed: ['en.json#other'],
  });
});

test('a file removed in the new version lists its page', () => {
  expect(result()).toContainEqual({page: 'app/three', changed: ['gone.ts']});
});

test('pages that follow develop are skipped', () => {
  expect(pages()).not.toContain('contribute/app');
});

test('a page already written for the new version is not listed', () => {
  const ahead = {
    'app/one': {...sources['app/one'], 'app-version': 'new'},
    'app/four': sources['app/four'],
  };
  expect(impact(read, 'old', 'new', ahead, 'app').map(({page}) => page)).toEqual(
    ['app/four'],
  );
});

test('only the sources of the asked repository count', () => {
  expect(pages()).not.toContain('plugin/one');
});

test('wrong arguments print the usage and exit with 2', () => {
  for (const args of [[], ['app'], ['website', 'v1.0.0']]) {
    const {exitCode, stderr} = Bun.spawnSync([
      process.execPath,
      join(import.meta.dir, '../scripts/impact.ts'),
      ...args,
    ]);
    expect(exitCode).toBe(2);
    expect(stderr.toString()).toContain('Usage: bun run impact');
  }
});
