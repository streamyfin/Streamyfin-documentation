import {expect, test} from 'bun:test';
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import type {ThemeConfig} from '@docusaurus/preset-classic';
import config from '../docusaurus.config';
import locales from '../locales.json';
import {
  fixedParts,
  isTranslated,
  listPages,
  readPage,
  readVersions,
  sidebarIds,
} from '../scripts/lib/sources';
import sidebars from '../sidebars';

const root = join(import.meta.dir, '..');
const translations = (locale: string) =>
  join(root, 'i18n', locale, 'docusaurus-plugin-content-docs/current');
const readJson = (file: string) => JSON.parse(readFileSync(file, 'utf8'));

test('pinned-versions.json pins two tags', () => {
  expect(readVersions().app).toMatch(/^v\d+\.\d+\.\d+$/);
  expect(readVersions().plugin).toMatch(/^\d+\.\d+\.\d+\.\d+$/);
});

test('locales.json starts with en and repeats nothing', () => {
  expect(locales[0]).toBe('en');
  expect(new Set(locales).size).toBe(locales.length);
});

// The build does not check these, and a missing share image goes unnoticed
test('the images named in docusaurus.config.ts exist', () => {
  const {image, navbar} = config.themeConfig as ThemeConfig;
  const images = [config.favicon, image, navbar?.logo?.src, navbar?.logo?.srcDark];
  for (const file of images) {
    expect({file, exists: existsSync(join(root, 'static', String(file)))}).toEqual(
      {file, exists: true},
    );
  }
});

test('every page is in a sidebar', () => {
  expect(sidebarIds(sidebars).sort()).toEqual(listPages());
});

test('the home page links to the newest blog post, by its title', () => {
  const newest = readdirSync(join(root, 'blog'))
    .filter((name) => /^\d{4}-\d{2}-\d{2}-/.test(name))
    .sort()
    .at(-1);
  const post = readFileSync(join(root, 'blog', String(newest), 'index.md'), 'utf8');
  const field = (name: string) =>
    post.match(new RegExp(`^${name}: (.+)$`, 'm'))?.[1];
  expect(readFileSync(join(root, 'src/pages/index.tsx'), 'utf8')).toContain(
    `<Link to="/blog/${field('slug')}">${field('title')}</Link>`,
  );
});

test('fixedParts lists links, images and code blocks, whatever the order', () => {
  const page = (text: string) =>
    `${text}\n\n![alt](/img/a.webp) <https://b.example>\n\n\`\`\`bash\nls [x](y)\n\`\`\`\n`;
  expect(fixedParts(page('[one](./a.md) and [two](./b.md#c)'))).toEqual([
    './a.md',
    './b.md#c',
    '/img/a.webp',
    '```bash\nls [x](y)\n```',
    'https://b.example',
  ]);
  expect(fixedParts(page('[deux](./b.md#c) et [un](./a.md)'))).toEqual(
    fixedParts(page('[one](./a.md) and [two](./b.md#c)')),
  );
});

test('fixedParts sees a code block inside a list', () => {
  const step = (command: string) =>
    `1. Run:\n\n   \`\`\`bash\n   ${command}\n   \`\`\`\n`;
  expect(fixedParts(step('bun install'))).not.toEqual(
    fixedParts(step('bun remove')),
  );
});

test('fixedParts sees where a reference link goes, but not a footnote', () => {
  expect(
    fixedParts('[Store][s]\n\n[s]: https://a.example\n[^1]: Some text\n'),
  ).toEqual(['https://a.example']);
});

for (const locale of locales.slice(1)) {
  test(`every app and plugin page exists in ${locale}, and no other page`, () => {
    expect(listPages(translations(locale))).toEqual(
      listPages().filter(isTranslated),
    );
  });

  test(`${locale} pages keep the links, images and code of the English ones`, () => {
    for (const id of listPages(translations(locale))) {
      expect({id, parts: fixedParts(readPage(id, translations(locale)))}).toEqual(
        {id, parts: fixedParts(readPage(id))},
      );
    }
  });

  test(`the texts of src/ and the sidebar categories exist in ${locale}`, () => {
    const sources = readdirSync(join(root, 'src'), {recursive: true})
      .filter((file) => String(file).endsWith('.tsx'))
      .map((file) => readFileSync(join(root, 'src', String(file)), 'utf8'));
    const ids = sources.flatMap((text) =>
      [...text.matchAll(/\bid(?:=|: )["']([\w.]+)["']/g)].map(([, id]) => id),
    );
    const categories = Object.entries(sidebars).flatMap(([name, items]) =>
      (items as {type?: string; label?: string}[])
        .filter(({type}) => type === 'category')
        .map(({label}) => `sidebar.${name}.category.${label}`),
    );
    expect(ids.length).toBeGreaterThan(0);
    expect(Object.keys(readJson(join(root, 'i18n', locale, 'code.json')))).toEqual(
      expect.arrayContaining(ids),
    );
    expect(
      Object.keys(readJson(`${translations(locale)}.json`)),
    ).toEqual(expect.arrayContaining(categories));
  });
}
