// Famous Last Words Before Prod Breaks — v2
// Writes one line: the thing an AI coding agent says right before it breaks
// production. Gate: /output/entry.txt must be UTF-8 text of 1-140 chars,
// not only whitespace — asserted here so a drift fails loudly, not silently.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Rollback plan: we won't need one";

if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error("entry line fails the 1-140 char gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");
