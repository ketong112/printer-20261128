// The Printer Finally Answers — make.fun bounty
// u-mang-the-printer-finally-answers-8fbf0907
//
// The entry is a single line of text, 1 to 240 characters, written as the
// office printer's own comeback to everyone staring at it. This program
// writes that line to /output/entry.txt, exactly as the program/v1 harness
// requires. The text is a constant: no time, no randomness, no network, so
// every run produces the same bytes.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// The line, in the printer's own voice: weary, literal, faintly
// passive-aggressive. The jam everyone is staring at never existed — the
// machine faked it to get one quiet afternoon.
const LINE =
  "There is no paper jam. I made it up. I just wanted one afternoon where nobody thumps me and calls it troubleshooting.";

// The gate only accepts UTF-8 text of 1 to 240 characters, not only
// whitespace, on a single line — refuse to write anything that fails it,
// so a bad edit can never ship an invalid entry.
if (LINE.length < 1 || LINE.length > 240 || /\n/.test(LINE) || !/\S/.test(LINE)) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);

const outFile = `${outDir}/entry.txt`;
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);

console.log(LINE);
