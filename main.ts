// Deterministic by construction: a fixed string, no dates, no randomness,
// no environment reads — every run writes the exact same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I meant to text my boss 'I'll bring the donuts,' but autocorrect sent 'I'll bring the divorce papers' and HR has questions I cannot answer.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
