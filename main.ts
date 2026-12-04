// The Apology After the Wrong Fix — make.fun entry.
// The apology is funnier for its confidence: the agent fixed the bug
// with total certainty, deployed it proudly, and only then found the
// real bug in another file, laughing at it the whole time.
// Revised: 145 chars, inside the 200-char gate — the apology works
// because the confidence is total right up until it collapses.
// Writes one original apology to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `I'm sorry — I fixed the bug with total confidence, deployed it proudly, and only then discovered the bug was in a different file, laughing at me.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
