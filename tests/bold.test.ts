import {expect, test} from 'bun:test';
import {join} from 'node:path';
import {boldTexts, readExceptions, uiStrings} from '../scripts/lib/bold';
import {reader} from '../scripts/lib/repos';
import {listPages, readPage, readVersions} from '../scripts/lib/sources';

// The first run downloads the app
const TIMEOUT = 120_000;
const root = join(import.meta.dir, '..');
const pages = [
  {catalogue: 'en.json', dir: join(root, 'docs')},
  {
    catalogue: 'fr-FR.json',
    dir: join(root, 'i18n/fr/docusaurus-plugin-content-docs/current'),
  },
];

test('boldTexts reads bold, not code', () => {
  expect(boldTexts('Tap **Settings**, then `**not this**`.')).toEqual([
    'Settings',
  ]);
  expect(boldTexts('```md\n**nor this**\n```\n')).toEqual([]);
});

test('a fence with text after it does not close a code block', () => {
  expect(
    boldTexts('~~~md\n~~~still code\n**not this**\n~~~\n**Play**\n'),
  ).toEqual(['Play']);
});

test('a backtick alone in its paragraph does not start code', () => {
  expect(
    boldTexts('Type a ` here.\n\nTap **Play**.\n\nThen another ` here.'),
  ).toEqual(['Play']);
});

test('boldTexts reads underscores and bold cut by a line break', () => {
  expect(boldTexts('Tap __Settings__, then **Playback &\ncontrols**.')).toEqual(
    ['Settings', 'Playback & controls'],
  );
  // Two stars alone in two paragraphs are not bold
  expect(boldTexts('2 ** 3\n\n4 ** 5')).toEqual([]);
});

test('uiStrings flattens the catalogue', () => {
  expect(uiStrings('{"a":{"b":"Settings"},"c":"Play"}')).toEqual(
    new Set(['Settings', 'Play']),
  );
});

test('a non-breaking space in the catalogue or the page makes no difference', () => {
  const known = uiStrings('{"a":"4\\u00a0heures"}');
  const texts = boldTexts('**4\u00a0heures** **4 heures**');
  expect(texts.filter((text) => known.has(text))).toHaveLength(2);
});

// Bold is only for buttons and menus, written as the app shows them
test.each(pages)(
  'every bold text of an app page is a text of the app: $catalogue',
  ({catalogue, dir}) => {
    const read = (file: string) =>
      uiStrings(reader('app')(readVersions().app, `translations/${file}`)!);
    // The app shows English where a translation is missing
    const known = new Set([...read(catalogue), ...read('en.json')]);
    const allowed = readExceptions();
    const unknown = listPages(dir)
      .filter((page) => page.startsWith('app/'))
      .flatMap((page) =>
        boldTexts(readPage(page, dir))
          .filter((text) => !known.has(text) && !allowed.has(text))
          .map((text) => `${page}: ${text}`),
      );
    expect(unknown).toEqual([]);
  },
  TIMEOUT,
);
