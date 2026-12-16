// The Funniest One-Line Excuse for Hitting Snooze — make.fun entry.
// The excuse, in one line: the alarm made the offer, manners did the rest.
import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const excuse =
  "I didn't hit snooze: my alarm offered nine more minutes, and I was raised never to refuse hospitality.";

if (excuse.length < 1 || excuse.length > 120 || excuse.includes("\n")) {
  throw new Error("excuse must be a single line of 1-120 characters");
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", excuse + "\n", { mode: 0o644 });
