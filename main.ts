// Cat Hotel Review: One Line, No Mercy
// Writes the single-line review to entry.txt after running each gate
// through its own small validator helper.

import * as fs from "node:fs";
import * as path from "node:path";

const REVIEW_LINE =
  "Kibble at floor level, bed on the human's chest (do not move), staff opens doors but never knocks, belly-rub spa billed as 'affection'. Would shed again.";

const MAX_CHARS = 159;

function checkMinLength(line: string): boolean {
  return Array.from(line).length >= 1;
}

function checkMaxLength(line: string): boolean {
  return Array.from(line).length <= MAX_CHARS;
}

function checkOneLine(line: string): boolean {
  return line.split(/\r\n|\r|\n/).length === 1;
}

function checkAsciiPrintable(line: string): boolean {
  return /^[\x20-\x7e]*$/.test(line);
}

function checkNoEdgeWhitespace(line: string): boolean {
  return line.length > 0 && line === line.trim();
}

function checkNotOnlyWhitespace(line: string): boolean {
  return line.trim().length > 0;
}

const gates: Array<{ label: string; run: (line: string) => boolean }> = [
  { label: "at least 1 character", run: checkMinLength },
  { label: "at most 159 characters", run: checkMaxLength },
  { label: "exactly one line", run: checkOneLine },
  { label: "printable ASCII only", run: checkAsciiPrintable },
  { label: "no leading or trailing whitespace", run: checkNoEdgeWhitespace },
  { label: "not whitespace-only", run: checkNotOnlyWhitespace },
];

for (const gate of gates) {
  if (!gate.run(REVIEW_LINE)) {
    throw new Error(`Gate failed: ${gate.label}`);
  }
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(destination, { recursive: true });
fs.writeFileSync(path.join(destination, "entry.txt"), REVIEW_LINE, "utf8");
console.log(`Wrote ${REVIEW_LINE.length} characters to entry.txt`);
