import {expect, test} from 'bun:test';
// @ts-expect-error This file of the plugin has no types
import {buildIndex} from '../node_modules/@easyops-cn/docusaurus-search-local/dist/server/server/utils/buildIndex';
// @ts-expect-error This file of the plugin has no types
import {tokenize} from '../node_modules/@easyops-cn/docusaurus-search-local/dist/client/client/utils/tokenize';

// patches/ makes the search plugin split words on apostrophes. A patch only
// applies to one version of the package: after an update, renew it.
const language = ['en', 'fr'];

test.each(["Utiliser l'application", 'Utiliser l’application'])(
  'a word after an apostrophe is found: %s',
  (title) => {
    const [{index}] = buildIndex([[{i: 1, t: title}]], {
      language,
      removeDefaultStopWordFilter: [],
      removeDefaultStemmer: false,
    });
    expect(index.search('application')).toHaveLength(1);
    expect(tokenize(title, language)).toEqual(['utiliser', 'l', 'application']);
  },
);
