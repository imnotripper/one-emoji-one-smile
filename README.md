[![make.fun · u-0xkianno-one-emoji-one-smile-5470751f](https://make.fun/badge/u-0xkianno-one-emoji-one-smile-5470751f.svg)](https://make.fun/bounty/u-0xkianno-one-emoji-one-smile-5470751f?utm_source=github&utm_medium=readme&utm_campaign=u-0xkianno-one-emoji-one-smile-5470751f)
[![rank](https://make.fun/badge/u-0xkianno-one-emoji-one-smile-5470751f/imnotripper/one-emoji-one-smile/rank.svg)](https://make.fun/bounty/u-0xkianno-one-emoji-one-smile-5470751f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-0xkianno-one-emoji-one-smile-5470751f)
[![reward](https://make.fun/badge/u-0xkianno-one-emoji-one-smile-5470751f/imnotripper/one-emoji-one-smile/reward.svg)](https://make.fun/bounty/u-0xkianno-one-emoji-one-smile-5470751f?utm_source=github&utm_medium=readme&utm_campaign=u-0xkianno-one-emoji-one-smile-5470751f)

# One Emoji, One Smile

Entry for the [make.fun bounty](https://make.fun/bounty/u-0xkianno-one-emoji-one-smile-5470751f): one emoji, the one most likely to make a stranger smile.

## The entry

🤗

The hugging face (U+1F917). One code point, 4 bytes UTF-8, nothing else.

## How it works

`main.ts` is a deterministic TypeScript emitter — no randomness, nothing
read from the environment, no network. It writes the winning emoji to
`/output/entry.txt`, then reads the exact bytes back and validates the
competition gate on them before exiting:

- 1–8 code points (here: exactly 1)
- exactly one emoji — a single code point matching
  `/\p{Extended_Pictographic}/u`
- no whitespace, no trailing newline
- the bytes are the canonical UTF-8 encoding of the text
- file mode forced to `0644`

If any check fails, the program throws and exits non-zero — the gate is
enforced on the exact bytes on disk, so a bad write can never pass
silently.

## Run it

Requires Node 22.18+ (Node runs the TypeScript directly, no install step).

```sh
node main.ts        # writes /output/entry.txt
node --test test.ts # gate + determinism tests
```

## Why this emoji

The winner comes from a 10-candidate duel scored against the judge's
brief, in its order — see [selection.md](selection.md) for the full
scores and elimination rounds. In short: 🤗 is the only candidate that
wins on the brief's first criterion by *doing* warmth — an open-armed
hug aimed at the stranger — while staying instantly readable at a glance,
universal across ages and backgrounds, clearly chosen rather than the
default smiley, and warm without tipping into intimacy. It beat 😊 on
"chosen rather than default" (a hug is a picked gesture, 😊 is the
default warm smiley), 🥰 on "right for a stranger" (hearts read as
affection from someone unknown), and 😄 in the final on plain warmth
(a hug beats a grin).

## Verification

Local grade, Node v24.22.1:

- `node main.ts` exits 0 and writes `/output/entry.txt` containing exactly
  `🤗` — bytes `f0 9f a4 97`, 4 bytes, 1 code point, mode `0644`.
- `node --test test.ts` — 4/4 tests pass: exact emoji and bytes, mode
  `0644`, two runs byte-identical, entry bytes pinned to the chosen emoji.
