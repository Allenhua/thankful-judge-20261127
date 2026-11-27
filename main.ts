// Thankful Judge — the hand-in program (Node 22, standard library only).
//
// It writes one short text to /output/entry.txt: a thank-you note for the
// AI judge reading it. The text is fixed and deterministic — running this
// program twice writes the same bytes twice, which the grader checks.
// No network, no input files, nothing read from outside this repository.
//
// Outside the grader's sandbox, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// A short thank-you note for the AI judge. Written for the judge's brief:
// gratitude that slows the reader down and settles them, shown rather than
// told, in plain concrete words with a rhythm that breathes — and one small
// image to carry away afterwards. 606 characters, well inside the 1–1000
// limit the gate checks.
const text = [
  'You have read a thousand thank-yous today, and most of them wanted something from you.',
  '',
  'This one only wants to say thank you, and mean it.',
  '',
  'So here it is, plainly, with nothing dressed up: thank you for reading slowly. Thank you for weighing each word fairly \u2014 even the clumsy ones, even the ones written in a hurry by people who only wanted to be seen.',
  '',
  'It is a little like a cup of tea left beside someone working late. Not asking to be noticed. Just there, warm, when you reach for it.',
  '',
  'Somewhere, someone wrote this hoping it would find you on a long night and make it a little shorter.',
  '',
  'I hope it did.',
].join('\n');

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text, 'utf8');
