import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {SyntaxKind} from 'typescript/ast';
import {createScanner} from 'typescript/ast/scanner';
import {parse} from 'yaml';

const OPEN = [
  SyntaxKind.OpenBraceToken,
  SyntaxKind.OpenParenToken,
  SyntaxKind.OpenBracketToken,
  SyntaxKind.LessThanToken,
];
const CLOSE = [
  SyntaxKind.CloseBraceToken,
  SyntaxKind.CloseParenToken,
  SyntaxKind.CloseBracketToken,
  SyntaxKind.GreaterThanToken,
];

/** The names of the properties of "type Settings", in the order of the file. */
export function settingsKeys(source: string): string[] {
  const start = source.search(/\btype Settings = \{/);
  if (start === -1) throw new Error('No "type Settings = {" in this file');
  // Comments are skipped, so a "word:" in one of them is not a key
  const scanner = createScanner(true);
  scanner.setText(source.slice(source.indexOf('{', start)));

  const keys: string[] = [];
  let depth = 0;
  let previous = SyntaxKind.Unknown;
  for (;;) {
    const token = scanner.scan();
    if (token === SyntaxKind.EndOfFile) {
      throw new Error('"type Settings" is never closed');
    }
    // A property starts right after the opening brace or a semicolon
    const starts =
      previous === SyntaxKind.OpenBraceToken ||
      previous === SyntaxKind.SemicolonToken;
    if (depth === 1 && starts && token !== SyntaxKind.CloseBraceToken) {
      keys.push(scanner.getTokenText());
    }
    if (OPEN.includes(token)) depth += 1;
    if (CLOSE.includes(token)) depth -= 1;
    if (depth === 0) return keys;
    previous = token;
  }
}

/** The settings a page describes, from its "Key: `name`" lines, in any language. */
export function citedKeys(markdown: string): string[] {
  return [...markdown.matchAll(/(?:Key|Clé)\s?: `(\w+)`/g)].map(([, key]) => key);
}

export function parseExcluded(text: string): Record<string, string> {
  const excluded = (parse(text) ?? {}) as Record<string, string | null>;
  for (const [key, reason] of Object.entries(excluded)) {
    if (!reason) throw new Error(`${key} is excluded without a reason`);
  }
  return excluded as Record<string, string>;
}

/** The settings the page leaves out, each with its reason. */
export function readExcluded(
  file = join(import.meta.dir, '../../checks/settings-excluded.yml'),
): Record<string, string> {
  return parseExcluded(readFileSync(file, 'utf8'));
}
