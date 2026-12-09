# Best Excuse Wins — entry writer

[![make.fun · u-cukimbekk-best-excuse-wins-ff0b70e9](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)
[![rank](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/irfanaguswahyudi/u-cukimbekk-best-excuse-wins-ff0b70e9/rank.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)
[![reward](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/irfanaguswahyudi/u-cukimbekk-best-excuse-wins-ff0b70e9/reward.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)

Competition: `u-cukimbekk-best-excuse-wins-ff0b70e9` (make.fun, program/v1).
The program writes one killer one-line excuse for missing a deadline to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set).

## The entry (112 chars, 1 sentence)

> I missed the deadline because my neighbor's parcel burst open and I lost the afternoon getting the bees back in.

Chosen by Mode MAX critique over 3 rounds (80 → 84 → 84, plateau at 84/100):
an ordinary favor escalates into a bee-recovery afternoon — specific, sayable
out loud, surprise lands on first reading, no stock excuse ("traffic", "alarm",
"dog ate my homework") anywhere near it.

## Run

```sh
node main.ts
# writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

Requires Node 22.18+ (runs TypeScript as-is). No dependencies, no network,
no file reads outside this repo, fully deterministic — every run writes the
exact same bytes.

## Test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/excuse-a node /absolute/path/to/main.ts
MAKEFUN_OUTPUT_DIR=/tmp/excuse-b node /absolute/path/to/main.ts
cmp /tmp/excuse-a/entry.txt /tmp/excuse-b/entry.txt   # byte-identical
wc -m /tmp/excuse-a/entry.txt                          # 112
```

See `TEST_RESULTS.md` for the recorded run proof.
