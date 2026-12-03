// A cat's honest review of its human, written to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only. The line is a single sentence: the cat rates its human
// like an employee on probation, and the only thing saving the human's job
// is the food service. The program checks its own output against the gate
// (1-120 characters, not only whitespace) before it writes anything.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "He locks the door, I yowl, he opens it, I leave \u2014 honestly, the food service is the only thing keeping him employed.";

const length = [...REVIEW].length;
if (length < 1 || length > 120 || REVIEW.trim().length === 0) {
  throw new Error(`review is ${length} characters, outside the 1-120 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, REVIEW, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Permissions are best-effort; the file content is what matters.
}
