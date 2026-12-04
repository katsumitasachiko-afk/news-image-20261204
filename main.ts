// news-image-20261204 — program entrypoint (harness program/v1).
// Runs on Node 22 with no dependencies and no network access.
// It takes the world-news infographic from assets/ and places a copy in
// screenshots/, which is where the grader looks for the entry's image.

import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const IMAGE = 'world-news-4-dec-2026.png';
const SOURCE = join('assets', IMAGE);
const OUT_DIR = 'screenshots';
const OUTPUT = join(OUT_DIR, IMAGE);

if (!existsSync(SOURCE)) {
  process.stderr.write(`news-image: source image missing: ${SOURCE}\n`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, OUTPUT);

// The copy must be byte-for-byte: refuse a short or partial write.
const sourceSize = statSync(SOURCE).size;
const { size } = statSync(OUTPUT);
if (size !== sourceSize) {
  process.stderr.write(`news-image: copy size mismatch: ${OUTPUT} is ${size} bytes, expected ${sourceSize}\n`);
  process.exit(1);
}
console.log(`news-image: wrote ${OUTPUT} (${size} bytes)`);
