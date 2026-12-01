// Funniest One-Line Programmer Horoscope
// Writes a single-line programmer horoscope to /output/entry.txt
// and verifies the written output byte-for-byte.
// Node 22, zero dependencies, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "The stars advise against pushing to main today — not because of fate, but because Dave is on holiday, and only Dave knows what that cron job does.";

// Step 1: validate the horoscope is a single non-blank line of 1-159 chars.
if (typeof LINE !== "string" || LINE.trim().length === 0) {
  throw new Error("Horoscope must be a non-empty string.");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Horoscope must be a single line.");
}
if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`Horoscope must be 1-159 chars, got ${LINE.length}.`);
}
console.log(`Horoscope validated: ${LINE.length} characters, single line.`);

// Step 2: ensure /output exists (create only, never delete it),
// write the horoscope, then read it back and verify it matches.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");

const readBack = readFileSync(OUTPUT_FILE, "utf8");
if (readBack !== LINE) {
  throw new Error("Verification failed: output does not match the horoscope.");
}
console.log(`Wrote ${readBack.length} characters to ${OUTPUT_FILE} and verified.`);
