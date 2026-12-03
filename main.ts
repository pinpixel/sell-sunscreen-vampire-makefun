import { mkdirSync, writeFileSync } from "node:fs";

// The one line that gets a vampire to buy sunscreen: sell the
// sunrise, not the lotion.
const line =
  "Think of it as insurance, Count: one bottle, and the sunrise stops being your deadline and starts being your view — SPF 5000, garlic-free, coffin-safe.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
