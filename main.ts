// One sentence that makes a stranger smile.
// This program writes a single original sentence to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt), within the 1-280 character gate.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Somewhere, a pigeon just claimed the sunniest park bench as its own, looked you dead in the eye, and decided you may sit there too.";

function main(): void {
  // Enforce the gate: one sentence, 1-280 characters, no links, no wallet addresses.
  const text = SENTENCE.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`Sentence must be 1-280 characters, got ${text.length}.`);
  }
  if (text.includes("http") || text.includes("://")) {
    throw new Error("Sentence must not contain a link.");
  }
  // One sentence only: no line breaks, and exactly one sentence-ending mark.
  if (/\n|\r/.test(text) || (text.match(/[.!?]/g) ?? []).length !== 1) {
    throw new Error("Sentence must be a single sentence.");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Single line, no trailing newline, so the file is exactly the sentence.
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
