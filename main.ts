// Best Excuse Wins — make.fun one-liner entry.
//
// The program writes exactly one short line: the funniest excuse for missing
// a deadline, in a single sentence. The line is the whole entry; the
// program's only job is to print it, unchanged, to stdout.
//
// Brief cap: one short line, a single sentence. The program also guards the
// house one-liner cap of 199 characters, so a bad edit fails loudly instead
// of handing in an invalid line.

// The line (105 characters, one sentence).
const LINE = "My deadline didn't stand a chance — my laptop updated itself, my notes, and apparently my will to live.";

const MAX_CHARS = 199;

if (LINE.length > MAX_CHARS) {
  process.stderr.write(`excuse: line is ${LINE.length} chars, over the ${MAX_CHARS} cap\n`);
  process.exit(1);
}

process.stdout.write(LINE + "\n");

// Verified locally: `node main.ts` prints the line above and nothing else;
// stdout minus its one trailing newline is byte-identical to LINE.
