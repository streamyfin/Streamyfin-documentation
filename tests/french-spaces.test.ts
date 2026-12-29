import {expect, test} from 'bun:test';
import frenchSpaces, {keepTogether} from '../src/remark/french-spaces';

const tree = () => ({
  type: 'root',
  children: [
    {
      type: 'paragraph',
      children: [
        {type: 'text', value: 'Clé : '},
        {type: 'inlineCode', value: 'a : b'},
        {type: 'strong', children: [{type: 'text', value: 'Prêt ?'}]},
      ],
    },
  ],
});

test('a line never breaks before the punctuation, nor inside the quotes', () => {
  expect(keepTogether('Clé : « Oui » ; prêt ? Oui ! 12:30, a:b')).toBe(
    'Clé\u00a0: «\u00a0Oui\u00a0»\u00a0; prêt\u00a0? Oui\u00a0! 12:30, a:b',
  );
});

test('only the French pages change, and never their code', () => {
  const french = tree();
  frenchSpaces()(french, {path: '/site/i18n/fr/docs/a.md'});
  expect(french.children[0].children).toEqual([
    {type: 'text', value: 'Clé\u00a0: '},
    {type: 'inlineCode', value: 'a : b'},
    {type: 'strong', children: [{type: 'text', value: 'Prêt\u00a0?'}]},
  ]);
  const windows = tree();
  frenchSpaces()(windows, {path: 'C:\\site\\i18n\\fr\\docs\\a.md'});
  expect(windows).toEqual(french);
  const english = tree();
  frenchSpaces()(english, {path: '/site/docs/a.md'});
  expect(english).toEqual(tree());
});
