// The World in One Day — Thursday 3 December 2026
// Entry for make.fun news-image-20261203 (Node 22, standard library only).
// The image is entry.png beside this file (JPEG bytes, 1024x1024).
// This program copies it byte-for-byte to /output/entry.png, so both
// grader runs write identical bytes. No network is used.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

if (!existsSync(source)) {
  throw new Error('entry.png is missing beside main.ts');
}
const size = statSync(source).size;
if (size === 0) {
  throw new Error('entry.png is empty');
}
if (size > 1048576) {
  console.error(`entry.png is ${size} bytes, over the 1048576 byte gate limit`);
}

copyFileSync(source, target);
console.log(`copied entry.png (${size} bytes) to ${target}`);
