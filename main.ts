// One-line memecoin pitch entry for make.fun.
// Writes the pitch to /output/entry.txt: exactly 158 characters, no trailing newline.
// The pitch is a single straight-faced sentence: a coin whose only guaranteed
// direction is up, because its holders' behaviour guarantees it.
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";

const PITCH =
  "REGRET is the only asset guaranteed to go up: every holder bought the top, sold the bottom, and still checks the chart at 3 a.m. like it's a weather forecast.";

mkdirSync("/output", { recursive: true });
// Atomic write: write to a temp file first, then rename, so a crash can never
// leave a half-written entry.txt behind. Then read it back and verify the
// bytes on disk are exactly the pitch (no trailing newline added).
const TMP = "/output/.entry.txt.tmp";
writeFileSync(TMP, PITCH, "utf8");
renameSync(TMP, "/output/entry.txt");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== PITCH) {
  throw new Error("entry.txt does not match the pitch");
}
