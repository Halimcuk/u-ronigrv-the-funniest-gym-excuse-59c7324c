// The Funniest Gym Excuse — entry for make.fun bounty
// u-ronigrv-the-funniest-gym-excuse-59c7324c
//
// A tiny Node program (standard library only, no dependencies, no network).
// When run, it writes exactly one funny excuse — a single line of plain
// text, well inside the 200-character gate — to entry.txt inside the
// harness output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a treadmill eats the speaker's shoelace in front of a full
// class, and the speaker is still too embarrassed to go back. One vivid,
// specific mishap anyone who has used a treadmill can picture; the laugh
// lands on the last few words, where the excuse turns out to be about
// hurt feelings rather than a broken machine — "face it" doing double
// duty for facing the treadmill and facing the embarrassment.
const LINE =
  "My treadmill ate my shoelace in front of a full class, and I am still not emotionally ready to face it again.";

// The harness hands us its output directory through the environment;
// fall back to the usual default so a local run behaves the same way.
// The directory is created first, since the sandbox may hand us a fresh
// path. Nothing already in the directory is removed: the grader mounts
// its own output location here, and deleting it would break the run.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");

console.log(`Wrote entry.txt (${LINE.length} characters).`);
