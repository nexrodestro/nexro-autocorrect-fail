// Deterministic by construction: a fixed string, no dates, no randomness,
// no environment reads — every run writes the exact same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Meant to text my grandma 'happy birthday.' Autocorrect sent 'happy birthday, Brenda.' My grandma is not Brenda. Brenda is delighted.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
