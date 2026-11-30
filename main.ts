// Startday — One Word for Monday (make.fun bounty entry).
//
// The entry is a single word put forward as the new name of Monday.
// This program writes that word, and nothing else, to /output/entry.txt,
// which the sealed scorer checks (UTF-8 text, 1-20 characters) and the
// house judge then compares pairwise against the published naming brief.
//
// The chosen word is "Startday":
//   - one word, no spaces, ending in "-day" like every other weekday;
//   - reads as a proper name, not a description, a mood or a joke;
//   - two short syllables plus "day": easy to say, easy to remember;
//   - brisk, forward-looking first-day-of-the-working-week feel;
//   - slides into any sentence where "Monday" goes ("See you on Startday").

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The single word offered as Monday's replacement.
const WORD = "Startday";

// The grader runs the program with its working directory at the repo root
// and expects the word at the absolute path /output/entry.txt.
const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // The sealed gate only accepts UTF-8 text of 1-20 characters that is not
  // only whitespace, so refuse to write anything that would fail it.
  if (!/^\S{1,20}$/.test(WORD)) {
    throw new Error(`Word ${JSON.stringify(WORD)} fails the entry gate`);
  }
  // Make sure the output directory exists, then write the word on its own.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, WORD + "\n", "utf8");
  console.log(`Wrote "${WORD}" to ${OUTPUT_PATH}`);
}

main();
