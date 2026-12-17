import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The printer's defence: the flawless test page proves it is not broken,
// so the urgent-document jam must be a choice — it can smell the deadline
// and refuses to be the only one in the office panicking about it.
const entry =
  "I don't jam because I'm broken — your test page was perfect. I jam because I can smell a deadline, and I refuse to be the only one panicking.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
