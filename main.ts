// Being Human, Reviewed in One Line
//
// Writes a single one-sentence product review of being human to
// /output/entry.txt. The line is fixed and hand-written: no randomness,
// no network, no input files, so every run produces identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The review closes with its star rating, as the brief requires:
// three filled stars out of five — lovely to look at, hard to live in.
const LINE =
  "Beautiful graphics, awful battery: charges eight hours nightly, still overheats, crashes when hungry, subscription fee is rent, and returns are not accepted. ★★★☆☆";

function writeEntry(): void {
  const primary = "/output/entry.txt";
  try {
    mkdirSync(dirname(primary), { recursive: true });
    writeFileSync(primary, LINE + "\n", "utf-8");
    return;
  } catch {
    // Fall through to a relative location if /output is not writable.
  }
  const fallback = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(fallback), { recursive: true });
  writeFileSync(fallback, LINE + "\n", "utf-8");
}

writeEntry();
