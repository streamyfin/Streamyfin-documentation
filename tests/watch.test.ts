import {expect, test} from 'bun:test';
import {join} from 'node:path';
import type {Reader} from '../scripts/lib/repos';
import type {PageSources} from '../scripts/lib/sources';
import {
  brokenLinks,
  goneFromDevelop,
  newRelease,
  publish,
  type Report,
  renderIssue,
} from '../scripts/watch';

const nothing: Report = {releases: [], developMissing: [], links: []};
const files: Record<string, Record<string, string>> = {
  v1: {'a.ts': '1', 'b.ts': '1'},
  v2: {'a.ts': '2', 'b.ts': '1'},
  develop: {'a.ts': '3'},
};
const read: Reader = (ref, path) => files[ref][path] ?? null;
const sources: Record<string, PageSources> = {
  'app/player': {app: ['a.ts', 'b.ts'], check: ['code']},
  'app/other': {app: ['b.ts'], check: ['code']},
  'contribute/app': {ref: 'develop', app: ['a.ts', 'b.ts'], check: ['code']},
};

test('the pinned version still being the latest is not a new release', () => {
  expect(newRelease(read, 'app', 'v1', 'v1', sources)).toEqual([]);
});

test('a new release comes with the pages whose sources changed', () => {
  expect(newRelease(read, 'app', 'v1', 'v2', sources)).toEqual([
    {
      repo: 'app',
      pinned: 'v1',
      latest: 'v2',
      pages: [{page: 'app/player', changed: ['a.ts']}],
    },
  ]);
});

test('only the pages that follow develop are compared to it', () => {
  expect(goneFromDevelop(read, 'app', sources)).toEqual([
    {page: 'contribute/app', gone: ['b.ts']},
  ]);
});

test('broken links and timeouts are read from the lychee report', () => {
  const link = (url: string, text: string) => ({
    url,
    status: {text},
    span: {line: 7, column: 1},
  });
  const report = JSON.stringify({
    error_map: {'docs/app/a.md': [link('https://a.test/', '404 Not Found')]},
    timeout_map: {'blog/b.md': [link('https://b.test/', 'Timeout')]},
  });
  expect(brokenLinks(report)).toEqual([
    {place: 'docs/app/a.md:7', url: 'https://a.test/', reason: '404 Not Found'},
    {place: 'blog/b.md:7', url: 'https://b.test/', reason: 'Timeout'},
  ]);
});

test('a broken link without a position is still reported', () => {
  const report = JSON.stringify({
    error_map: {'a.md': [{url: 'https://a.test/', status: {text: '404'}}]},
    timeout_map: {},
  });
  expect(brokenLinks(report)).toEqual([
    {place: 'a.md', url: 'https://a.test/', reason: '404'},
  ]);
});

test('an unreadable lychee report is an error, not an absence of broken links', () => {
  expect(() => brokenLinks('')).toThrow();
  expect(() => brokenLinks('{}')).toThrow();
});

test('nothing to report gives no issue', () => {
  expect(renderIssue(nothing)).toBeNull();
});

test('a new release lists the pages to review and what to change after', () => {
  const body = renderIssue({
    ...nothing,
    releases: newRelease(read, 'app', 'v1', 'v2', sources),
  });
  expect(body).toContain('streamyfin/streamyfin/compare/v1...v2');
  expect(body).toContain('- `app/player`: `a.ts`');
  expect(body).toContain('pinned-versions.json');
  expect(body).not.toContain('develop');
});

test('a new release that touches no page still asks to move the version', () => {
  const body = renderIssue({
    ...nothing,
    releases: [{repo: 'plugin', pinned: '1', latest: '2', pages: []}],
  });
  expect(body).toContain('No page');
  expect(body).toContain('pinned-versions.json');
});

test('sources gone from develop and broken links are listed', () => {
  const body = renderIssue({
    releases: [],
    developMissing: [{page: 'contribute/app', gone: ['b.ts']}],
    links: [{place: 'docs/a.md:7', url: 'https://a.test/', reason: '404'}],
  });
  expect(body).toContain('- `contribute/app`: `b.ts`');
  expect(body).toContain('- `docs/a.md:7`: https://a.test/ (404)');
});

/** Stands in for gh, with the number of the open issue, and keeps the calls. */
function fakeGh(open = '') {
  const calls: {args: string[]; input?: string}[] = [];
  const gh = (args: string[], input?: string) => {
    calls.push({args, input});
    return args[1] === 'list' ? open : '';
  };
  const done = () => calls.map(({args}) => args.slice(0, 2).join(' '));
  return {gh, calls, done};
}

test('the first report opens an issue with the label', () => {
  const {gh, calls, done} = fakeGh();
  publish('text', gh);
  expect(done()).toEqual(['issue list', 'label create', 'issue create']);
  expect(calls[2].args).toContain('watch');
  expect(calls[2].input).toBe('text');
});

test('the next report rewrites the open issue', () => {
  const {gh, calls, done} = fakeGh('12');
  publish('text', gh);
  expect(done()).toEqual(['issue list', 'issue edit']);
  expect(calls[1].args).toContain('12');
  expect(calls[1].input).toBe('text');
});

test('nothing left to review closes the open issue', () => {
  const {gh, calls, done} = fakeGh('12');
  publish(null, gh);
  expect(done()).toEqual(['issue list', 'issue close']);
  expect(calls[1].args).toContain('12');
});

test('nothing to review and no open issue changes nothing', () => {
  const {gh, done} = fakeGh();
  publish(null, gh);
  expect(done()).toEqual(['issue list']);
});

// Without the links, the issue would lose them, or be closed
test('without a link report it only runs dry, and says so', () => {
  for (const args of [[], ['--publish'], ['a.json', 'b.json']]) {
    const {exitCode, stderr} = Bun.spawnSync([
      process.execPath,
      join(import.meta.dir, '../scripts/watch.ts'),
      ...args,
    ]);
    expect(exitCode).toBe(2);
    expect(stderr.toString()).toContain('bun run watch --dry-run');
  }
});
