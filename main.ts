import { mkdirSync, writeFileSync } from "node:fs";

// Release Notes From Real Life: one changelog line, 1-160 characters,
// written to /output/entry.txt for the sealed gate scorer. Stdout alone
// is not scored, so the file write below is the actual entry.
const MAX_CHARS = 160;
const MIN_CHARS = 1;

// Flat, factual, unflattering: a version number, concrete counts (14
// apps, 47 minutes), and the punch saved for the last clause.
const line =
  "v3.1.4 — 'Just checking the time' unlocked the phone, opened 14 apps, burned 47 minutes; the time was never checked.";

// Count code points so the check matches how the gate counts characters.
const charCount = [...line].length;

function fail(reason: string): never {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

if (charCount < MIN_CHARS) fail("line is empty");
if (charCount > MAX_CHARS) {
  fail(`line is ${charCount} characters, over the ${MAX_CHARS} limit`);
}
if (line.includes("\n") || line.includes("\r")) {
  fail("line must be a single line with no newline characters");
}
if (line.trim().length === 0) fail("line is only whitespace");
if (line.startsWith(" ") || line.endsWith(" ")) {
  fail("line must not start or end with a space");
}
if (!/[.!?]$/.test(line)) {
  fail("line must end with terminal punctuation (. ! or ?)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
console.log(`OK: ${charCount}/${MAX_CHARS} characters, written to /output/entry.txt`);
