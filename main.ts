// The Funniest Thing Your Phone Would Say
// A make.fun entry: writes the entry line to /output/entry.txt (the gate reads it there).
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The phone's confession lists what it alone witnesses — the 3 a.m.
// searches, the ignored notifications, the 1% battery — and lands on
// its one act of loyalty: never reporting any of it to mom.
const LINE = "I've seen your 3 a.m. searches, your 63 unread notifications and your battery drop to 1% — and the bravest thing I do every day is not texting your mom about any of it.";

// The gate accepts 1 to 200 characters; fail loudly here rather than
// writing an entry the checker would reject.
if ([...LINE].length < 1 || [...LINE].length > 200) {
  throw new Error(`entry line is ${[...LINE].length} characters, outside the 1..200 limit`);
}

// Write the single line to the output directory, and report its
// character count so a human running the program sees it is in bounds.
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE + '\n', 'utf8');
process.stdout.write('wrote entry.txt (' + [...LINE].length + ' chars)\n');
