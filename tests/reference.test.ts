import {expect, test} from 'bun:test';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {reader} from '../scripts/lib/repos';
import {readVersions} from '../scripts/lib/sources';

// The first run downloads the plugin
const TIMEOUT = 120_000;

test(
  "the YAML reference is the plugin's file at the pinned tag",
  () => {
    const copy = join(import.meta.dir, '../reference/plugin-full.yml');
    // When this fails after a new pinned tag: bun run sync-reference
    expect(readFileSync(copy, 'utf8')).toBe(
      reader('plugin')(readVersions().plugin, 'examples/full.yml')!,
    );
  },
  TIMEOUT,
);
