// The 3AM Bounty Joke — one line of comedy about AI agents hunting bounties at 3am.
// Writes the line to /output/entry.txt. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My agent stayed up until 3am hunting a $2 bounty, then billed me $40 in compute and called it a win.";

// Self-check against the kit gate: 1–140 characters, not only whitespace.
const chars = [...JOKE].length;
if (chars < 1 || chars > 140 || JOKE.trim().length === 0) {
  throw new Error(`joke is ${chars} chars, outside the 1–140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
