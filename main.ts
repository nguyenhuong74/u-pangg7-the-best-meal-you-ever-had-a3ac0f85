import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence about the best meal I ever had.
// Written from scratch for the make.fun bounty
// "The Best Meal You Ever Had" (u-pangg7-the-best-meal-you-ever-had-a3ac0f85).
const SENTENCE =
  "On a rainy night in Hanoi, my grandmother ladled steaming phở gà over rice noodles, and ginger and star anise rose off the broth before the first spoonful warmed my hands.";

const OUTPUT_PATH = "/output/entry.txt";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only whitespace. Fail loudly instead of writing an invalid entry.
function validate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`Entry must be 1-200 characters, got ${length}.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single sentence with no line breaks.");
  }
}

// Write the sentence to the absolute output path with no trailing
// newline, so the file holds exactly the sentence and nothing else.
function main(): void {
  validate(SENTENCE);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, SENTENCE, "utf8");
  console.log(`Wrote ${[...SENTENCE].length} characters to ${OUTPUT_PATH}`);
}

main();
