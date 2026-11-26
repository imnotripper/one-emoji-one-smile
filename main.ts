// One Emoji, One Smile — deterministic emitter.
//
// Writes exactly one emoji to /output/entry.txt and validates the gate
// on the exact bytes before exiting. No randomness, nothing read from
// the environment, no network, no file reads outside the entry itself.
//
// The winning emoji is 🤗 (U+1F917 hugging face), chosen by the
// candidate duel recorded in selection.md.

import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const WINNER = "\u{1F917}"; // 🤗 hugging face — 1 code point, 4 bytes UTF-8

function validate(text: string, bytes: Buffer): void {
  const codePoints = [...text];
  if (codePoints.length < 1 || codePoints.length > 8) {
    throw new Error(`gate failed: ${codePoints.length} code points, need 1-8`);
  }
  if (codePoints.length !== 1) {
    throw new Error(`gate failed: expected exactly one emoji, got ${codePoints.length} code points`);
  }
  const cp = codePoints[0];
  if (!/\p{Extended_Pictographic}/u.test(cp)) {
    throw new Error(`gate failed: ${JSON.stringify(cp)} is not an emoji`);
  }
  if (/\s/u.test(text)) {
    throw new Error("gate failed: entry contains whitespace");
  }
  // Strict round-trip: the exact bytes must be the canonical UTF-8
  // encoding of the decoded text (rejects overlong forms, BOM, etc.).
  if (!Buffer.from(text, "utf8").equals(bytes)) {
    throw new Error("gate failed: bytes are not the canonical UTF-8 encoding of the entry");
  }
}

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  const bytes = Buffer.from(WINNER, "utf8");
  writeFileSync(OUTPUT_PATH, bytes, { mode: 0o644 });
  chmodSync(OUTPUT_PATH, 0o644);
  // Read back the exact bytes and validate the gate on them.
  const written = readFileSync(OUTPUT_PATH);
  const text = new TextDecoder("utf-8", { fatal: true }).decode(written);
  validate(text, written);
  console.log(`wrote ${OUTPUT_PATH}: ${text} (${written.length} bytes, ${[...text].length} code point)`);
}

main();
