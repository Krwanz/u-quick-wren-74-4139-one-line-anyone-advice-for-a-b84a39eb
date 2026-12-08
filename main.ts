// One Line, Anyone: Advice for a Fresh Start
// Writes a single line of advice for someone starting over to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Begin with the smallest honest step, and take it before the day ends.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
