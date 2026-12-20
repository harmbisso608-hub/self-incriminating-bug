// A bug report title where the reporter is clearly the bug.
// One line to /output/entry.txt; gate allows 1 to 200 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The joke turns on the button working exactly as labelled. Asking
// support to investigate the reporter's confidence makes the title
// confess while pretending to file a technical complaint. Revised:
// "reckless display" stays, it sounds like an incident report.
const line =
  'BUG: The app erased my draft the instant I hit "Delete draft" — please investigate this reckless display of self-confidence.';

const limit = 200;
if (line.length < 1 || line.length > limit) {
  throw new Error(`bug line is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("the bug title must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not the bug title we sent");
}
console.log(`bug line verified: ${line.length}/${limit} chars`);
