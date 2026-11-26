// Tests for the one-emoji-one-smile emitter: run the program, then check
// the gate on what it actually wrote.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const EXPECTED = '🤗';

test('emitter writes a valid single-emoji entry', () => {
  execFileSync(process.execPath, ['main.ts'], { cwd: import.meta.dirname });
  const text = readFileSync('/output/entry.txt', 'utf8');
  const body = text.replace(/\n$/, '');
  assert.equal(body, EXPECTED);
  assert.ok(!body.includes('\n'), 'must be a single line');
  const chars = [...body].length;
  assert.ok(chars >= 1 && chars <= 8, `gate needs 1-8 chars, got ${chars}`);
  assert.ok(body.trim().length > 0, 'must not be only white space');
  // 1 code point for the single hugging-face emoji; the emitter's own
  // count must match what main.ts prints, not a hand count.
  assert.equal(chars, 1, 'must be exactly one emoji');
});

test('two runs are byte-identical', () => {
  execFileSync(process.execPath, ['main.ts'], { cwd: import.meta.dirname });
  const first = readFileSync('/output/entry.txt');
  execFileSync(process.execPath, ['main.ts'], { cwd: import.meta.dirname });
  const second = readFileSync('/output/entry.txt');
  assert.deepEqual(first, second);
});
