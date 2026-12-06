// Hot Take — make.fun entry for u-pucuys-hot-take-adf310bb.
//
// The program writes one line to /output/entry.txt: a single unhedged
// sentence stating a controversial but true take on AI coding agents.
// The take is fixed in this file so every run is deterministic, and a
// built-in validation gate checks it against the competition gate
// (1-199 characters, one line, one sentence, no hedging) before writing.
//
// Run with: node main.ts
// Requires: Node 22+ (runs TypeScript directly). No dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The take: the sharpest true claim I can defend in one sentence.
// Senior engineers used to write the code and review each other's work;
// with agents, the review step is now the job, and it is routinely
// skipped — diffs get approved on trust, not on reading.
const HOT_TAKE =
  "AI coding agents have turned senior engineers into proofreaders who approve code they never read.";

// Words that hedge, soften, or qualify a claim. A hot take must carry
// none of them: one unhedged sentence, no throat-clearing.
const HEDGE_WORDS = [
  "maybe",
  "perhaps",
  "probably",
  "likely",
  "somewhat",
  "arguably",
  "in my opinion",
  "i think",
  "sort of",
  "kind of",
  "could be",
  "might",
  "usually",
  "often",
];

/**
 * Check the take against the competition gate and the judge's brief:
 * one line, 1-199 characters, a single sentence, no hedging, not only
 * whitespace. Returns a list of problems; an empty list means valid.
 */
function validateTake(text: string): string[] {
  const problems: string[] = [];

  if (text.length < 1 || text.length > 199) {
    problems.push(`length ${text.length} is outside 1-199 characters`);
  }
  if (text.trim().length === 0) {
    problems.push("text is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("text spans more than one line");
  }
  // Exactly one sentence: one terminal period, at the end, and no other
  // sentence-ending punctuation inside the line.
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    problems.push("text is not exactly one sentence ending in a period");
  }
  const lowered = text.toLowerCase();
  for (const hedge of HEDGE_WORDS) {
    if (lowered.includes(hedge)) {
      problems.push(`hedging word found: "${hedge}"`);
    }
  }
  // The claim must be about AI coding agents, not about AI in general:
  // the judge's first criterion is a take on AI coding agents.
  if (!lowered.includes("ai coding agent")) {
    problems.push('text does not name "AI coding agents"');
  }
  if (text.includes("  ")) {
    problems.push("text contains a double space");
  }
  return problems;
}

function main(): void {
  const problems = validateTake(HOT_TAKE);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`invalid take: ${problem}`);
    }
    process.exit(1);
  }

  // The output directory is mounted by the grader; create it if missing
  // but never delete it — removing a mounted directory fails the run.
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const outPath = join(outputDir, "entry.txt");
  writeFileSync(outPath, HOT_TAKE, "utf8");
  console.log(`wrote ${HOT_TAKE.length} characters to ${outPath}`);
}

main();
