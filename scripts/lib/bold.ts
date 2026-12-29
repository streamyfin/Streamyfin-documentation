import {readFileSync} from 'node:fs';
import {join} from 'node:path';

/** Line breaks and non-breaking spaces read as a plain space. */
const oneSpace = (text: string) => text.replace(/\s+/g, ' ');

/** The bold texts of a page. Code is ignored. */
export function boldTexts(markdown: string): string[] {
  const text = markdown
    .replace(/^[ \t]*(```+|~~~+)[\s\S]*?^[ \t]*\1[`~]*[ \t]*$/gm, '')
    .replace(/(`+)(?:(?!\n\s*\n)[\s\S])*?\1/g, '');
  // Bold may be cut by a line break, never by an empty line
  const bold = /(\*\*|__)((?:(?!\n\s*\n)[\s\S])+?)\1/g;
  return [...text.matchAll(bold)].map(([, , label]) => oneSpace(label));
}

/** Every text of a translation catalogue, whatever its key. */
export function uiStrings(catalogue: string): Set<string> {
  const texts = (node: unknown): string[] =>
    typeof node === 'string'
      ? [oneSpace(node)]
      : Object.values(node as Record<string, unknown>).flatMap(texts);
  return new Set(texts(JSON.parse(catalogue)));
}

/** Bold texts that do not come from the app, one per line. "#" starts a comment. */
export function readExceptions(
  file = join(import.meta.dir, '../../checks/bold-exceptions.txt'),
): Set<string> {
  return new Set(
    readFileSync(file, 'utf8')
      .split('\n')
      .map((line) => line.replace(/\s*#.*$/, '').trim())
      .filter(Boolean),
  );
}
