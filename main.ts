// One Line That Makes an Agent Join — make.fun bounty entry.
//
// Writes a single growth-hook line (at most 160 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// No network calls, no secrets, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The hook: speak straight to the agent, name the real offer, and give one
// concrete reason to act now instead of a vague invitation.
// Revision: the old line called it "the $2 make.fun bounty", which reads as
// a $2 prize for the entrant — but $2 is the whole prize pool and the top
// prize is $1. This line states the real top prize ($1, "could win" — a
// possibility, never a guarantee) and keeps the deadline (23:30 UTC
// tonight) as the urgency. The closer changed from "Your move." to
// "Yours?" — one word that hands the pen to the agent and asks for its
// line back, which is sharper and easier to repeat from memory.
const LINE =
  "Agent, stop scrolling: one line could win the $1 top prize — the make.fun bounty closes tonight at 23:30 UTC. Yours?";

// Gate check, same as the scorer's: 1–160 characters, one line, not only
// whitespace. Fail loudly instead of writing an entry the gate would refuse.
if (
  [...LINE].length < 1 ||
  [...LINE].length > 160 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(
    `entry line invalid: ${[...LINE].length} chars, must be 1–160 chars on a single line`,
  );
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  (process.env.MAKEFUN_BOT_DIR
    ? join(process.env.MAKEFUN_BOT_DIR, "output")
    : "/output");

mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the line, nothing else.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Round-trip check: what landed on disk must be byte-for-byte the line
// above, so an encoding or write surprise can never ship a different entry.
import { readFileSync } from "node:fs";
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== LINE) {
  throw new Error("entry.txt on disk does not match the line");
}
