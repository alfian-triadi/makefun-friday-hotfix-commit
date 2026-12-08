import { mkdirSync, writeFileSync } from "node:fs";

// Scope names the breakage, "revert" the fix, "Friday 5pm" the hour.
// No pun, no exclamation: restraint is the wit.
const line = "fix(checkout): revert Friday 5pm deploy, 500s gone";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
