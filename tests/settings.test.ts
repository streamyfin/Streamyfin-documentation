import {expect, test} from 'bun:test';
import {join} from 'node:path';
import {reader} from '../scripts/lib/repos';
import {
  citedKeys,
  parseExcluded,
  readExcluded,
  settingsKeys,
} from '../scripts/lib/settings';
import {pageVersion, readPage, readSources} from '../scripts/lib/sources';

// The first run downloads the app
const TIMEOUT = 120_000;
const pages = [
  {locale: 'en', dir: join(import.meta.dir, '../docs')},
  {
    locale: 'fr',
    dir: join(
      import.meta.dir,
      '../i18n/fr/docusaurus-plugin-content-docs/current',
    ),
  },
];

test('settingsKeys reads the Settings type, optional keys included', () => {
  const source = `
export type Other = { no: 1 };
export type Settings = {
  home?: Home | null;
  /** A comment with a fake: key; */
  size: (typeof Sizes)[keyof typeof Sizes];
  nested: { inner: string; other?: number };
  // commented: out;
  perShow: Record<string, number>;
  searchEngine: "Marlin" | "Jellyfin";
};
export type After = { no: 1 };`;
  expect(settingsKeys(source)).toEqual([
    'home',
    'size',
    'nested',
    'perShow',
    'searchEngine',
  ]);
});

test('settingsKeys refuses a file without the Settings type', () => {
  expect(() => settingsKeys('export type Other = { no: 1 };')).toThrow(
    'type Settings',
  );
});

test('citedKeys reads the keys of the page', () => {
  expect(
    citedKeys('### Search engine\nDefault: Jellyfin. Key: `searchEngine`'),
  ).toEqual(['searchEngine']);
  expect(citedKeys('Par défaut : Jellyfin. Clé : `searchEngine`')).toEqual([
    'searchEngine',
  ]);
});

test('an excluded key needs a reason', () => {
  expect(parseExcluded('home: Set by the plugin only')).toEqual({
    home: 'Set by the plugin only',
  });
  expect(() => parseExcluded('home:')).toThrow('home');
});

// In both directions: a new setting of the app fails here until the page
// describes it, and a setting the app removed fails here until it is gone
test.each(pages)(
  'the page documents every setting of the app, and invents none: $locale',
  ({dir}) => {
    const version = pageVersion(readSources()['app/settings'], 'app');
    const source = reader('app')(version, 'utils/atoms/settings.ts');
    const all = settingsKeys(source!);
    const excluded = Object.keys(readExcluded());
    expect(excluded.filter((key) => !all.includes(key))).toEqual([]);
    expect(citedKeys(readPage('app/settings', dir)).sort()).toEqual(
      all.filter((key) => !excluded.includes(key)).sort(),
    );
  },
  TIMEOUT,
);
