// Pitch the 1 kg High-Protein Pizza — make.fun entry.
// Writes one short pitch (1-600 chars, single line) to /output/entry.txt,
// then reads it back and verifies length, single-line shape and exact match.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PITCH =
  "One kilo of pizza. 120 grams of protein. Zero guilt — and it still tastes like pizza. " +
  "A Greek-yogurt-and-egg-white dough bakes crisp in a home oven, loaded with 300 g of shredded chicken, " +
  "200 g of low-fat mozzarella, and a rich tomato sauce. " +
  "Every slice is cheesy, saucy, properly filling — not a sad diet compromise. " +
  "Mix, top, bake 15 minutes, then eat the whole thing, because a pizza this big, this lean, and this good was never meant to be shared.";

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, PITCH, "utf8");

// Read-back verification: length gate (1-600 chars), single line, exact match.
const back = readFileSync(OUT, "utf8");
if (back.length < 1 || back.length > 600) {
  throw new Error(`entry length ${back.length} outside 1-600 chars`);
}
if (back.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (back.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (back !== PITCH) {
  throw new Error("read-back mismatch: entry.txt does not match the pitch");
}
console.log(`OK: wrote ${back.length} chars to ${OUT}`);
