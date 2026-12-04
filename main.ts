// One Line Only: Your Cat's Honest Review of You — Entry 2
// The program writes a single cat-review line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line reviews the human as an employer: the laptop is the cat's heated
// bed, and the 3am zoomies are unpaid overtime. Nothing else is written.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My human bought a laptop for work; I claimed it as my heated bed, and my 3am zoomies are overtime he never pays.";

// Gate: the entry must be 1-120 characters of non-whitespace text.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`Review line is ${LINE.length} characters; must be 1-120`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// The grader collects the file as another user: make it world-readable.
// The VM umask (0007) would otherwise leave it 660.
try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort; a chmod failure must not fail the run.
}
