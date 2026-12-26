import {mkdirSync} from 'node:fs';
import {join} from 'node:path';

export type RepoName = 'app' | 'plugin';

/** The text of a file at a tag or branch, null when it is not there. */
export type Reader = (ref: string, path: string) => string | null;

export const SLUGS: Record<RepoName, string> = {
  app: 'streamyfin/streamyfin',
  plugin: 'streamyfin/jellyfin-plugin-streamyfin',
};
const CACHE = join(import.meta.dir, '../../.cache/sources');

function git(repo: RepoName, ...args: string[]) {
  const {exitCode, stdout, stderr} = Bun.spawnSync(
    ['git', '--git-dir', join(CACHE, `${repo}.git`), ...args],
    {env: {...process.env, GIT_TERMINAL_PROMPT: '0'}},
  );
  return {ok: exitCode === 0, out: stdout.toString(), err: stderr.toString()};
}

// Kept under our own names, so a tag and a branch are looked up the same way
const cached = (ref: string) => `refs/docs/${ref}`;

/** Downloads one tag or branch, without its history, into .cache/sources. */
export function fetchRef(repo: RepoName, ref: string): void {
  const url = `https://github.com/${SLUGS[repo]}.git`;
  mkdirSync(CACHE, {recursive: true});
  git(repo, 'init', '--quiet', '--bare');
  const {ok, err} = git(
    repo,
    'fetch',
    '--quiet',
    '--no-tags',
    '--depth=1',
    url,
    `+${ref}:${cached(ref)}`,
  );
  if (!ok) {
    throw new Error(
      `Could not download ${ref} from ${url}. This needs the network, and a tag or branch that exists.\n${err.trim()}`,
    );
  }
}

/** Reads files of a repository. A ref that is not in the cache is downloaded first. */
export function reader(repo: RepoName): Reader {
  return (ref, path) => {
    if (!git(repo, 'rev-parse', '--verify', '--quiet', cached(ref)).ok) {
      fetchRef(repo, ref);
    }
    const file = git(repo, 'cat-file', 'blob', `${cached(ref)}:${path}`);
    return file.ok ? file.out : null;
  };
}
