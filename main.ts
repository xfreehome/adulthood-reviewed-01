// Adulthood, Reviewed in One Sentence
// make.fun micro-bounty entry: u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
// Writes the one-sentence review to the output file the grader reads.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Would not recommend: adulthood promised freedom, delivered bills, laundry, and a back that files a complaint every morning.";

// Output dir comes from MAKEFUN_OUTPUT_DIR when the grader sets it.
// Never write next to main.ts: the grader runs from a read-only copy
// of the repo (/bot, mode 0444), so writing into the repo fails EACCES.
// Fallback is <cwd>/output only for local runs.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY, "utf8");
chmodSync(outFile, 0o644);

const chars = ENTRY.length;
const words = ENTRY.trim().split(/\s+/).length;
const lines = ENTRY.split("\n").length;
console.log(`Wrote ${outFile}`);
console.log(`Gate check: ${chars} chars (1-160), ${words} words (<=25), ${lines} line(s)`);
if (chars < 1 || chars > 160 || words > 25 || lines !== 1) {
  console.error("Gate check FAILED");
  process.exit(1);
}
console.log("Gate check PASSED");
