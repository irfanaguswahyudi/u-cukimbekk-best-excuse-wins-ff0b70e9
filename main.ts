// Best Excuse Wins — u-cukimbekk-best-excuse-wins-ff0b70e9
// Writes one one-line excuse for missing a deadline to entry.txt.
// Humor mechanism: a mundane cause (parcel burst open) escalates into an
// absurd afternoon-long chore (herding escaped bees) — the excuse stays
// plausible enough to be funny instead of random, and the whole chain fits
// one sentence under the 140-char gate.
// Deterministic: a single constant string, no network, no file reads,
// no randomness, no clock, no environment input besides the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I missed the deadline because my neighbor's parcel burst open and I lost the afternoon getting the bees back in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
