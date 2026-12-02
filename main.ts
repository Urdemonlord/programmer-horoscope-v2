import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Programmer Horoscope v2 (u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7).
// Funniest one-line programmer horoscope, 1-159 characters. The joke lands
// on the double punch: "lucky number" is the classic horoscope setup,
// flipped into zero people who understand the inherited code, and the
// second punch ("the author left in March") names the specific sting.
// Deadpan, specific to inheriting an unknown codebase, no setup wasted.
// The entry is the whole work: one line, no build step, no runner.
// A bad entry must fail loudly here, never ship silently to the judge.
const ENTRY =
  "Taurus, your lucky number is the number of people who understand the code you inherited: zero, and the author left in March.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if ([...ENTRY].length < 1 || [...ENTRY].length > 159) {
  throw new Error(`entry is ${[...ENTRY].length} characters, outside the 1-159 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  // Leading or trailing whitespace would silently change the judged text.
  throw new Error("entry must not have leading or trailing whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
