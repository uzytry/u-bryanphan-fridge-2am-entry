// What Your Smart Fridge Judges You For at 2 AM — make.fun entry.
// Node 22, standard library only. Writes one sentence to entry.txt
// in $MAKEFUN_OUTPUT_DIR (default /output): the message a smart
// fridge drops in the family group chat after the fourth 2 AM
// door opening.
//
// The voice is a deadpan incident report: "suspect" turns a sleepy
// snack hunt into a tiny heist, the cold glow and the whispered
// "nothing to eat" at a full fridge are the recognizable 2 AM
// details, and the laugh is saved for the final words — the
// grand escape loot is one pickle.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "2 AM, fourth opening: suspect stood in my cold glow, " +
  "whispered 'nothing to eat' at a full fridge, " +
  "and escaped with one pickle.";

// Gate guard: UTF-8 text of 1-180 characters, not only whitespace.
// Count code points, and fail loudly rather than write an invalid
// entry if the line is ever edited past the cap.
const chars = [...entry].length;
if (chars < 1 || chars > 180 || entry.trim().length === 0) {
  throw new Error(`entry outside 1-180 character gate: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
