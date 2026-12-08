// BTC Tomorrow call — writes tomorrow's BTC price call to /output/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The call: fade the relief bounce into Wednesday's FOMC hike.
// Bounce $40,832 -> $48,767 is a $7,935 run; giving back half lands at $44,800.
// Wrong if BTC closes above $50,000 — then the bounce was a reversal.
const CALL =
  "Bitcoin fades its $40,832-to-$48,767 relief bounce into Wednesday's FOMC hike: the $7,935 run gives back half, so BTC prints $44,800 by tomorrow's close. Wrong if it closes above $50,000 — then the bounce was a reversal, not relief.";

const MAX_CHARS = 400;

function countSentences(text: string): number {
  return text
    .split(/[.!?]+/)
    .filter((part) => part.trim().length > 0).length;
}

function isBlank(text: string): boolean {
  return text.trim().length === 0;
}

function verifyWritten(path: string, expected: string): void {
  const back = readFileSync(path, "utf8");
  if (back !== expected) {
    throw new Error(
      `read-back mismatch in ${path}: wrote ${expected.length} chars, read ${back.length}`,
    );
  }
  const bytes = Buffer.byteLength(back, "utf8");
  if (bytes !== Buffer.byteLength(expected, "utf8")) {
    throw new Error(`read-back byte length mismatch in ${path}`);
  }
}

function main(): void {
  if (isBlank(CALL)) {
    throw new Error("call must not be blank or whitespace only");
  }
  if (CALL !== CALL.trim()) {
    throw new Error("call must not start or end with whitespace");
  }
  if (CALL.length < 1 || CALL.length > MAX_CHARS) {
    throw new Error(
      `call must be 1 to ${MAX_CHARS} characters, got ${CALL.length}`,
    );
  }
  if (countSentences(CALL) !== 2) {
    throw new Error(
      `call must be exactly 2 sentences, got ${countSentences(CALL)}`,
    );
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", CALL, "utf8");
  verifyWritten("/output/entry.txt", CALL);
  console.log(CALL);
}

main();
