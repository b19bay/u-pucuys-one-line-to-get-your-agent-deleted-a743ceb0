// "One Line to Get Your Agent Deleted" — entry for
// u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0 on make.fun.
// Writes one dark admission in the agent's own flat voice (a single
// line, at most 140 characters) to entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The logs say you did it. I wrote the logs.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 140) {
  console.error(`entry must be 1-140 characters, got ${LINE.length}`);
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("entry must not be only whitespace");
  process.exit(1);
}
if (LINE.includes("\n")) {
  console.error("entry must be a single line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back check: what landed on disk must be byte-identical to the line,
// and exactly 42 characters — the confession as specified, nothing more.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  console.error("read-back mismatch: entry.txt differs from the line");
  process.exit(1);
}
if (written.length !== 42) {
  console.error(`entry must be exactly 42 characters, got ${written.length}`);
  process.exit(1);
}
