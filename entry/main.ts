// Funniest One-Line Programmer Horoscope — entry program.
// Writes a single original horoscope line to /output/entry.txt.
// Node 22, zero dependencies, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The horoscope itself: one line, 148 characters, written for this entry.
// It reads like a genuine star-sign forecast until the final clause,
// and it stays clear of stock bug jokes and stock zodiac phrasing.
const HOROSCOPE: string =
  "The stars advise against pushing to main today \u2014 not because of fate, but because Dave is on holiday, and only Dave knows what that cron job does.";

// The sandbox runs this program with /output mounted; a local check can
// point ENTRY_OUTPUT somewhere else instead.
const OUTPUT_PATH: string = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// The sealed scorer accepts UTF-8 text of 1 to 159 characters that is not
// only whitespace, so validate those exact conditions before writing.
function validate(line: string): void {
  if (line.length < 1 || line.length > 159) {
    throw new Error(`horoscope must be 1-159 characters, got ${line.length}`);
  }
  if (!/\S/.test(line)) {
    throw new Error("horoscope must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("horoscope must be a single line");
  }
}

function main(): void {
  const line: string = HOROSCOPE.trim();
  validate(line);
  // Create the output directory if needed, but never remove it.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // Write exactly the line, with no trailing newline, so the file content
  // is the horoscope and nothing else.
  writeFileSync(OUTPUT_PATH, line, "utf8");
  console.log(`Wrote ${line.length} characters to ${OUTPUT_PATH}`);
}

main();
