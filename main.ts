// Pitch a Game in One Line — u-shino-pitch-a-game-in-one-line-a0014c57.
//
// One line, 124 characters, pitching an original game idea to a publisher.
// The program writes the pitch deterministically to entry.txt inside the
// output directory the grader provides.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Patch Notes: you're the last bug in a live game, dodging hotfixes and " +
  "rewriting the world's code to survive the next update.";

const ENTRY_FILE = "entry.txt";

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const outputDir = resolveOutputDir();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, ENTRY_FILE), PITCH, "utf8");
