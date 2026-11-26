// Tests for the one-emoji emitter.
//
// Run: node --test test.ts
// (Runs main.ts as a subprocess; the gate is checked on the exact
// bytes it writes, so the tests verify the shipped artifact, not a copy.)

import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const DIR = dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = "/output/entry.txt";

function runEmitter(): void {
  execFileSync("node", [join(DIR, "main.ts")], { stdio: "pipe" });
}

function readEntry(): { text: string; bytes: Buffer } {
  const bytes = readFileSync(OUTPUT_PATH);
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  return { text, bytes };
}

test("emitter exits 0 and writes exactly one emoji", () => {
  runEmitter();
  const { text, bytes } = readEntry();
  assert.equal(text, "\u{1F917}"); // 🤗 hugging face
  assert.equal(bytes.length, 4);
  assert.equal([...text].length, 1);
  assert.match(text, /^\p{Extended_Pictographic}$/u);
  assert.equal(text.trim(), text);
  assert.ok(!text.endsWith("\n"));
});

test("entry file mode is 0644", () => {
  runEmitter();
  const mode = statSync(OUTPUT_PATH).mode & 0o777;
  assert.equal(mode, 0o644);
});

test("two runs are byte-identical", () => {
  runEmitter();
  const first = readFileSync(OUTPUT_PATH);
  runEmitter();
  const second = readFileSync(OUTPUT_PATH);
  assert.ok(first.equals(second), "runs differ");
  assert.equal(first.length, 4);
});

test("entry bytes are pinned to the chosen emoji", () => {
  // Pins the exact bytes so any accidental change to the winner fails
  // loudly. (The house reference texts are revealed only with the final
  // kit, so non-identity against them cannot be checked locally; the
  // winner was chosen by our own duel in selection.md, not copied.)
  runEmitter();
  const { bytes } = readEntry();
  assert.equal(bytes.length, 4);
  assert.equal(bytes.toString("hex"), "f09fa497");
});
