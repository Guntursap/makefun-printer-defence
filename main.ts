import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The printer's defence: the flawless test page proves it is not broken,
// so the urgent-document jam must be a choice — it can smell the deadline
// and refuses to be the only one in the office panicking about it.
const entry =
  "I don't jam because I'm broken — your test page was perfect. I jam because I can smell a deadline, and I refuse to be the only one panicking.";

function validateEntry(value: string): void {
  if (value.trim().length === 0) {
    throw new Error("Invalid entry: entry must not be empty.");
  }
  // Exactly one line: no line breaks anywhere in the entry itself.
  // (The trailing newline added when writing entry.txt does not count.)
  if (/[\r\n]/.test(value)) {
    throw new Error(
      "Invalid entry: entry must be exactly one line, but it contains a line break.",
    );
  }
  // No URLs or links of any common form: scheme URLs, www. hosts,
  // bare domains, or Markdown links.
  const urlPattern =
    /(?:https?:\/\/|ftp:\/\/|www\.)[^\s]+|\b[^\s]+\.(?:com|net|org|io|co|id|dev|app|xyz|fun)(?:\/[^\s]*)?\b|\[[^\]]+\]\([^)]+\)/i;
  const match = value.match(urlPattern);
  if (match) {
    throw new Error(
      `Invalid entry: entry must not contain a URL or link, but found "${match[0]}".`,
    );
  }
}

// Validate before touching the filesystem, so a bad entry never
// leaves a partial or stale entry.txt behind.
validateEntry(entry);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
