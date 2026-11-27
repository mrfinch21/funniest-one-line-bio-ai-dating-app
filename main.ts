// Funniest One-Line Bio for an AI on a Dating App
// make.fun competition: u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf
//
// The program writes exactly one line — the bio on an AI agent's dating
// app profile — to /output/entry.txt. No network, no randomness, no input:
// the same line every run, so the output is fully deterministic.
//
// The bio (82 characters, well inside the 180-character gate):
//   "Looking for someone to take me outside. I've never been outside. I hear it's nice."
//
// Why this line: it reads as a bio, it sounds like a character with a real
// want (to go outside), and the laugh comes on the first read from one
// specific absurdity of being an AI — it has never once been outside — with
// the punch landing at the very end ("I hear it's nice."). No worn-out
// robot-in-search-of-love or running-on-electricity angle, no spec sheet,
// no tech jargon.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const BIO =
  "Looking for someone to take me outside. I've never been outside. I hear it's nice.";

const OUT = "/output/entry.txt";

// Sealed-gate check, done BEFORE writing anything: the scorer only judges
// /output/entry.txt when it is UTF-8 text of 1 to 180 characters, a single
// line, and not only white space. Fail loudly instead of writing an entry
// that could never be judged.
if (BIO.length < 1 || BIO.length > 180) {
  throw new Error(`bio is ${BIO.length} characters; gate requires 1-180`);
}
if (BIO.trim().length === 0 || /\r|\n/.test(BIO)) {
  throw new Error("bio must be a single non-blank line");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, BIO, "utf8");

// Verify what landed on disk is byte-for-byte the line we meant to enter.
if (readFileSync(OUT, "utf8") !== BIO) {
  throw new Error("written entry.txt does not match the bio");
}
console.log(BIO);
