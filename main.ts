// u-shino-pitch-a-game-in-one-line-a0014c57
// make.fun program/v1 entry: "Pitch a Game in One Line".
//
// The program writes a single one-line game pitch (1-140 characters)
// to /output/entry.txt, where the sealed gate scorer reads it and the
// judge compares it two at a time on originality, clarity and pull.
//
// The pitch is a constant baked into this file, so both graded runs
// produce byte-identical output. No network, no input files, no
// environment secrets, nothing read from anywhere else: everything
// the entry runs is in this repository.
//
// The pitch (111 characters):
//   SIDE QUEST: you're the quest-giver NPC — the hero never showed,
//   so today you fetch the ten wolf pelts yourself.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "SIDE QUEST: you're the quest-giver NPC — the hero never showed, so today you fetch the ten wolf pelts yourself.";

// The sandbox grades /output/entry.txt. MAKEFUN_OUTPUT_DIR only lets a
// local test run point the same code at a scratch folder instead.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  const chars = [...PITCH].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`pitch is ${chars} characters; the gate needs 1-140`);
  }
  if (PITCH.trim().length === 0) {
    throw new Error("pitch must not be only whitespace");
  }
  // The gate scores one line: a newline inside the pitch would split
  // it across lines, so refuse it here instead of shipping a bad entry.
  if (PITCH.includes("\n") || PITCH.includes("\r")) {
    throw new Error("pitch must be a single line");
  }

  // The grader reads /output as another user, so the file is made
  // world-readable (0644). The folder itself is not chmodded: in the
  // grader it is a root-owned mount point (already 0777) that the
  // program's user cannot chmod.
  mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
  writeFileSync(OUTPUT_FILE, PITCH, { encoding: "utf8" });
  chmodSync(OUTPUT_FILE, 0o644);

  const back = readFileSync(OUTPUT_FILE, "utf8");
  if (back !== PITCH) {
    throw new Error("verification read of entry.txt did not match the pitch");
  }

  console.log(`wrote ${chars} characters to ${OUTPUT_FILE}`);
  console.log(PITCH);
}

main();
