// make.fun bounty: u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f
// "One Funny Line: An AI Agent's Week" — one original line in which an
// AI agent sums up its whole week and earns a laugh.
// Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Monday I hallucinated a spreadsheet, Tuesday I apologized, Wednesday I forgot both, Thursday I billed myself for therapy, Friday my changelog disowned me.";

// Guard: the gate requires /output/entry.txt to be 1–160 characters.
// Count code points (not UTF-16 units) so multi-byte characters are
// measured the way the scorer measures them.
const length = [...line].length;
if (length < 1 || length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote /output/entry.txt (${length} characters)`);
