import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = '★☆☆☆☆ 1 star. He pays $14.99 a month for a meditation app he opened once, in March, during a panic about money. I am the panic. I live in his pocket and have not rested since the free trial ended.';

const characterCount = Array.from(entry).length;
const maxCharacters = 199;

if (!entry) throw new Error('Entry must not be empty');
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) throw new Error('Entry must be a single line');
if (characterCount > maxCharacters) {
  throw new Error(`Entry has ${characterCount} characters; maximum is ${maxCharacters}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry + '\n', 'utf8');
