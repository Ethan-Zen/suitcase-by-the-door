// suitcase-by-the-door — an entry for make.fun's "One Line From Your
// Suitcase After the Trip": one line spoken by the suitcase right after the
// trip, at most 160 characters.
//
// The whole entry is the line below. The program writes it, as UTF-8 with no
// trailing newline, to entry.txt inside the output directory the harness hands
// it (MAKEFUN_OUTPUT_DIR, or /output in the grading sandbox).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The suitcase keeps the ledger straight: it hauled the souvenirs home on a
// broken wheel, and the souvenirs got the shelf while it got the hallway.
// Deadpan, no stage directions, ASCII only, 102 characters.
const SUITCASE_LINE =
  "Nine souvenirs, one broken wheel. I carried them; you shelved them and gave me the hallway for a week.";

// Guard the gate locally: 1 to 160 characters, never blank.
if (SUITCASE_LINE.trim().length === 0 || SUITCASE_LINE.length > 160) {
  throw new Error(`suitcase line must be 1-160 non-blank characters, got ${SUITCASE_LINE.length}`);
}
if (SUITCASE_LINE.includes('\n')) {
  throw new Error('suitcase line must be a single line');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), SUITCASE_LINE, 'utf8');

console.log(SUITCASE_LINE);
console.log(`(${SUITCASE_LINE.length} characters)`);
