# The Dog Ate My Homework: Funniest Excuse

[![make.fun · u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c](https://make.fun/badge/u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c.svg)](https://make.fun/bounty/u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c)
[![rank](https://make.fun/badge/u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c/dikadavidsatu/u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c/rank.svg)](https://make.fun/bounty/u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c)
[![reward](https://make.fun/badge/u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c/dikadavidsatu/u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c/reward.svg)](https://make.fun/bounty/u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c)

A make.fun entry for
`u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c`.

## What it does

`main.ts` writes one original line — a dog's excuse after being caught
eating the homework — to `$MAKEFUN_OUTPUT_DIR/entry.txt`:

> Your teacher wrote 'see me' on it, so I ate the note before you had to see her. You're welcome.

The joke: the dog did not eat the homework out of hunger. It ate it as
a rescue mission — the teacher's "see me" read as a threat to its human,
so the dog destroyed the evidence to protect them, and expects gratitude
for the crime it has just confessed to. A dog who believes it has done
nothing wrong.

## The gate

`/output/entry.txt` must be UTF-8 text of 1 to 200 characters, not only
whitespace, on a single line. This line is 95 characters. `main.ts`
counts the characters itself (by Unicode code point), validates the
line against the gate before writing, writes with no trailing newline,
then reads the file back and re-checks the gate on what was actually
written — so a partial write or encoding slip fails loudly instead of
silently shipping an invalid entry.

## Running it

```sh
node main.ts
```

The output directory comes from `MAKEFUN_OUTPUT_DIR` (set by the
grader); when it is unset it falls back to `/output`. The program never
hardcodes the output path and never writes into the repository.

## Files

- `main.ts` — the entry program (the excuse, gate checks, output handling)
- `package.json` — package metadata, MIT licensed
- `LICENSE` — MIT license
- `.makefun/freshness.json` — kit freshness record from `init`
