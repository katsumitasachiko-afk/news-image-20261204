// news-image-20261204: entrypoint (harness program/v1, Node 22, no deps, no network).
// The deliverable is the world-news infographic for 4 December 2026.
// This program copies the source image from assets/ into screenshots/,
// which is where the grader reads the entry's image from.

import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SOURCE = join('assets', 'world-news-4-dec-2026.png');
const OUTPUT_DIR = 'screenshots';
const OUTPUT = join(OUTPUT_DIR, 'world-news-4-dec-2026.png');

// Fail loudly (instead of a bare copy error) when the source image is missing,
// so the grader's log shows exactly which file was expected.
if (!existsSync(SOURCE)) {
  process.stderr.write(`news-image: missing source ${SOURCE}\n`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(SOURCE, OUTPUT);

const { size } = statSync(OUTPUT);
console.log(`news-image: wrote ${OUTPUT} (${size} bytes)`);
