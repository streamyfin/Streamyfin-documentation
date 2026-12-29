// Copies the plugin's example with every setting, at the pinned tag, for plugin/yaml-reference.
import {mkdirSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {reader} from './lib/repos';
import {readVersions} from './lib/sources';

const SOURCE = 'examples/full.yml';
const target = join(import.meta.dir, '../reference/plugin-full.yml');

const {plugin} = readVersions();
const text = reader('plugin')(plugin, SOURCE);
if (text === null) throw new Error(`${SOURCE} is not in the plugin at ${plugin}`);

mkdirSync(join(target, '..'), {recursive: true});
writeFileSync(target, text);
console.log(`reference/plugin-full.yml is ${SOURCE} of the plugin ${plugin}`);
