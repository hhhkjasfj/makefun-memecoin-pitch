// One-Line Memecoin Pitch — $REGRET
// A program that writes the pitch to /output/entry.txt (1-160 UTF-8 chars).
// Node 22, no dependencies. Run: node main.ts
import fs from "node:fs";

const LINE =
  "REGRET is the only asset guaranteed to go up: every holder bought the top, sold the bottom, and still checks the chart at 3 a.m. like it's a weather forecast.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
