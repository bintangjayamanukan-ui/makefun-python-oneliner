// Best One Line of Python — make.fun entry (program/v1).
// Writes one line of Python to /output/entry.txt: a recursive
// walrus lambda that flattens arbitrarily nested lists in a single
// expression. It is a real, reusable trick — flatten any nesting
// without importing anything — and it runs exactly as written:
// print((f:=lambda x:[y for i in x for y in f(i)] if isinstance(x,list) else [x])([1,[2,[3,4]],5]))
// prints [1, 2, 3, 4, 5]. Verified locally with python3 before commit.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "print((f:=lambda x:[y for i in x for y in f(i)] if isinstance(x,list) else [x])([1,[2,[3,4]],5]))";

const MAX_CHARS = 500;

function codePointLength(text: string): number {
  return [...text].length;
}

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const n = codePointLength(line);
  if (n < 1 || n > MAX_CHARS) {
    throw new Error(`entry is ${n} characters, must be 1-${MAX_CHARS}`);
  }
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${codePointLength(ENTRY)} characters to /output/entry.txt`);
