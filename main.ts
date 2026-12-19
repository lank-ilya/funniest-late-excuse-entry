// A one-line excuse for being late to work.
// The joke stacks three small workplace betrayals in one breath:
// a resigned alarm, a bus on leave, and an employee who still
// somehow clocked in to a morning nobody else attended.
// Keeping it under the 160-character cap is checked below,
// and the validated text is written for the judge to read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — my alarm resigned, my bus took a personal day, and somehow I was the only employee who showed up to my own morning.";

if (line.length === 0 || line.length > 160) {
  throw new Error("line must be 1 to 160 characters");
}

const destination = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${line}\n`, "utf8");
console.log(line);
