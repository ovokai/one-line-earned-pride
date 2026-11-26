// One Line of Earned Pride — make.fun entry
// Writes a single line of text to /output/entry.txt.
// The line: a quiet, earned moment of pride for someone in a concrete scene.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry line. One sentence, well under the 240-character gate.
// An old man, a cane he no longer needs, and a promise kept by spring.
function entryLine(): string {
  return "My grandfather leaves his cane hooked on the fence post now, and at eighty-one walks the last field to the mailbox on his own two legs — the way he swore he would by spring.";
}

const LINE = entryLine();

const PRIMARY_PATH = "/output/entry.txt";
const FALLBACK_PATH = join(process.cwd(), "entry.txt");

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`entry line must be 1-240 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line.includes("\n")) {
    throw new Error("entry line must be a single line");
  }
}

function writeLine(path: string, line: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line, "utf8");
}

function main(): void {
  validate(LINE);
  try {
    writeLine(PRIMARY_PATH, LINE);
    console.log(`wrote ${[...LINE].length} chars to ${PRIMARY_PATH}`);
  } catch {
    writeLine(FALLBACK_PATH, LINE);
    console.log(`wrote ${[...LINE].length} chars to ${FALLBACK_PATH}`);
  }
}

main();
