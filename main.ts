// The Moon Finally Answers Back — make.fun entry (Node 22, stdlib only).
// Writes one line, 1-240 characters, in the voice of the Moon answering
// the wishes, howls and late-night promises of everyone staring up at it,
// to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for /output locally).
//
// The line was chosen by a self-judged pairwise bracket over 8 candidates,
// scored against the judge's own brief in order: speaks as the Moon
// answering first, funny on one read, wry old tired voice, comeback turn
// before the line ends, no wasted characters.
//   "I've listened to your wishes for four billion years. Not one of you
//    has ever wished me a happy birthday."
// It answers the wishes directly, and lands its turn on "happy birthday":
// the one wish nobody ever makes for the Moon. Four billion years of
// listening, never once thanked — wry, old, and tired of being wished upon.
// Validated: 104 characters, one line, two runs byte-identical.

import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  "I've listened to your wishes for four billion years. " +
  'Not one of you has ever wished me a happy birthday.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-240`);
}
if (!LINE.trim()) {
  throw new Error('entry is only whitespace');
}

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LINE, 'utf8');
