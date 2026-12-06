// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable Bitcoin + AI prediction for 2027
// to /output/entry.txt — exactly 155 characters, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In 2027, regulators seize an AI agent's Bitcoin wallet — $50 million frozen for trading without a license — and Bitcoin still ends the year above $200,000.";

if ([...LINE].length > 180 || [...LINE].length < 1) {
  throw new Error("entry line must be 1-180 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
