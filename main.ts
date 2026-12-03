import { mkdirSync, writeFileSync } from "node:fs";

// The one line that gets a vampire to buy sunscreen: sell the
// sunrise, not the lotion.
const line =
  "Count, you've spent 400 years hiding from the sun. One bottle of SPF 5000 gives you the sunrise back — beaches, brunches, no coffin by noon. Garlic-free, stake-free, eternity approved.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
