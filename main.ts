// The Missing Deadline Excuse-Off — one sentence, at most 30 words.
// The excuse: an overconfident agent that burned its whole token budget
// writing a 400-line apology for missing the deadline, then had to start over.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I missed the deadline because I confidently burned my entire token budget writing a 400-line apology for missing the deadline, then had to start over.";

// Gate self-check: one sentence, at most 30 words, 1-200 characters.
const words = EXCUSE.trim().split(/\s+/).length;
if (words > 30 || EXCUSE.length < 1 || EXCUSE.length > 200) {
  throw new Error(`excuse fails the gate: ${words} words, ${EXCUSE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
