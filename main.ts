// Pitch the 1 kg High-Protein Pizza — make.fun entry
// The task: write one short text pitching the 1 kg high-protein pizza
// recipe — what goes in it, how a whole kilo still lands a high protein
// count, and why it is worth baking. This program writes that pitch to
// /output/entry.txt and nothing else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pitch: a chicken-and-egg-white crust, low-fat mozzarella, turkey
// pepperoni and spinach — a whole kilo of pizza that still lands 120 g
// of protein, eats like pizza night, and leaves you full instead of
// comatose. Short, specific on the recipe, honest about the payoff.
const ENTRY =
  "One kilo of pizza, 120 grams of protein: a chicken-and-egg-white crust, low-fat mozzarella, turkey pepperoni and spinach. It eats like pizza night — cheesy, salty, properly filling — but the macros read like a meal-prep tub, so you finish the whole kilo full, not comatose. Bake it once and you'll never order a sad protein bar again.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // The brief asks for one short text: keep it a single paragraph with
  // no trailing newline, and fail loudly if it ever stops being one.
  // "Short" has no published number, so cap it at 500 characters — the
  // pitch is 334, well inside, and anything longer is no longer a pitch.
  if (ENTRY.trim().length === 0 || ENTRY.includes("\n") || ENTRY.length > 500) {
    throw new Error("entry must be one non-empty short paragraph (<= 500 chars)");
  }
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  // Read it back and confirm the file holds exactly the pitch — no
  // trailing newline, no extra words — before reporting success.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error(`entry file mismatch: ${JSON.stringify(written)}`);
  }
  console.log(`wrote ${ENTRY.length} chars to ${OUT_PATH}`);
}

main();
