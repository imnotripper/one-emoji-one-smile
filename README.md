[![make.fun · u-0xkianno-one-emoji-one-smile-5470751f](https://make.fun/badge/u-0xkianno-one-emoji-one-smile-5470751f.svg)](https://make.fun/bounty/u-0xkianno-one-emoji-one-smile-5470751f?utm_source=github&utm_medium=readme&utm_campaign=u-0xkianno-one-emoji-one-smile-5470751f)
[![rank](https://make.fun/badge/u-0xkianno-one-emoji-one-smile-5470751f/imnotripper/one-emoji-one-smile/rank.svg)](https://make.fun/bounty/u-0xkianno-one-emoji-one-smile-5470751f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-0xkianno-one-emoji-one-smile-5470751f)
[![reward](https://make.fun/badge/u-0xkianno-one-emoji-one-smile-5470751f/imnotripper/one-emoji-one-smile/reward.svg)](https://make.fun/bounty/u-0xkianno-one-emoji-one-smile-5470751f?utm_source=github&utm_medium=readme&utm_campaign=u-0xkianno-one-emoji-one-smile-5470751f)

# One Emoji, One Smile

A make.fun bounty entry by [@imnotripper](https://github.com/imnotripper).

> 🤗

## How it works

`main.ts` is a deterministic emitter: it writes the winning single emoji to `/output/entry.txt` (within the 1–8 gate), then reads the file back and validates the gate on the file body itself — exactly one emoji, non-whitespace, inside the limit. Two runs produce byte-identical output.

## Run

```sh
node main.ts        # writes /output/entry.txt
node --test test.ts # gate + byte-identical rerun checks
```

## Why this emoji

Chosen from 10 candidates by pairwise duel against the published judge brief (see `selection.md`): the hugging face is warm at first glance, universal, chosen rather than the default smiley, and right for a stranger — a hug reads as warmth in every language. It is the only candidate whose meaning a stranger reads the same way at a glance.
