import {expect, test} from 'bun:test';
import {mkdirSync, mkdtempSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import type {Reader} from '../scripts/lib/repos';
import {
  listPages,
  missing,
  pageVersion,
  readPage,
  readSources,
  sidebarIds,
  splitEntry,
} from '../scripts/lib/sources';

const tempDir = () => mkdtempSync(join(tmpdir(), 'docs-sources-'));

/** Writes a sources file with one page and returns its path. */
function fixture(text: string): string {
  const file = join(tempDir(), 'sources.yml');
  writeFileSync(file, `app/page:\n${text.replace(/^/gm, '  ')}\n`);
  return file;
}

test('splitEntry reads a JSON key', () => {
  expect(splitEntry('translations/en.json#home.settings')).toEqual({
    path: 'translations/en.json',
    key: 'home.settings',
  });
  expect(splitEntry('app.json')).toEqual({path: 'app.json'});
});

test('missing reports a file or a JSON key that is not there', () => {
  const read: Reader = (_ref, path) =>
    ({'a.ts': 'x', 'en.json': '{"x":{"y":1}}'})[path] ?? null;
  expect(
    missing(read, 't1', ['a.ts', 'gone.ts', 'en.json#x.y', 'en.json#x.z']),
  ).toEqual(['gone.ts', 'en.json#x.z']);
});

test('readSources reads a valid entry', () => {
  expect(readSources(fixture('app: [a.ts]\ncheck: [code, tv]'))).toEqual({
    'app/page': {app: ['a.ts'], check: ['code', 'tv']},
  });
});

test('readSources refuses an unknown check', () => {
  expect(() => readSources(fixture('check: [guess]'))).toThrow(/guess/);
});

test('readSources refuses an unknown field', () => {
  expect(() => readSources(fixture('apps: [a.ts]\ncheck: [code]'))).toThrow(
    /apps/,
  );
});

test('readSources refuses a page that nobody checked', () => {
  expect(() => readSources(fixture('app: [a.ts]'))).toThrow(/check/);
  expect(() => readSources(fixture('check: []'))).toThrow(/check/);
});

test('readSources refuses a branch other than develop', () => {
  expect(() => readSources(fixture('ref: main\ncheck: [code]'))).toThrow(
    /main/,
  );
});

test('a page can be ahead of the pinned version of the app', () => {
  const pinned = {app: 'v1.0.0', plugin: '2.0.0.0'};
  const page = readSources(
    fixture('app-version: v1.1.0\ncheck: [code]'),
  )['app/page'];
  expect(pageVersion(page, 'app', pinned)).toBe('v1.1.0');
  expect(pageVersion(page, 'plugin', pinned)).toBe('2.0.0.0');
  expect(pageVersion({check: ['code']}, 'app', pinned)).toBe('v1.0.0');
  expect(pageVersion({ref: 'develop', check: ['code']}, 'app', pinned)).toBe(
    'develop',
  );
});

test('readSources refuses an app-version that is not a version, or with a ref', () => {
  expect(() =>
    readSources(fixture('app-version: main\ncheck: [code]')),
  ).toThrow(/main/);
  expect(() =>
    readSources(fixture('app-version: [v1.1.0]\ncheck: [code]')),
  ).toThrow(/app-version/);
  expect(() =>
    readSources(fixture('ref: develop\napp-version: v1.1.0\ncheck: [code]')),
  ).toThrow(/develop/);
});

test('readSources refuses a source that is not in a list', () => {
  expect(() => readSources(fixture('app: a.ts\ncheck: [code]'))).toThrow(
    /list/,
  );
});

test('listPages finds .md and .mdx files in every folder', () => {
  const dir = tempDir();
  mkdirSync(join(dir, 'plugin'));
  writeFileSync(join(dir, 'plugin/yaml.mdx'), '');
  writeFileSync(join(dir, 'plugin/index.md'), '');
  writeFileSync(join(dir, 'plugin/notes.txt'), '');
  expect(listPages(dir)).toEqual(['plugin/index', 'plugin/yaml']);
});

test('readPage returns the text of a page', () => {
  expect(readPage('contribute/documentation')).toContain('sources.yml');
});

test('sidebarIds flattens categories and skips plain links', () => {
  expect(
    sidebarIds({
      one: [
        'a',
        {type: 'doc', id: 'b'},
        {type: 'link', label: 'x', href: 'https://example.com'},
        {
          type: 'category',
          label: 'c',
          link: {type: 'doc', id: 'c'},
          items: ['d', {type: 'category', label: 'e', items: ['f']}],
        },
      ],
      two: ['g'],
    }),
  ).toEqual(['a', 'b', 'c', 'd', 'f', 'g']);
});

test('every page has an entry and every entry has a page', () => {
  expect(Object.keys(readSources()).sort()).toEqual(listPages());
});
