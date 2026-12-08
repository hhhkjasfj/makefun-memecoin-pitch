# $REGRET — One-Line Memecoin Pitch

[![make.fun · u-ninetynine99-n-one-line-memecoin-pitch-49a12b45](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/hhhkjasfj/makefun-memecoin-pitch/rank.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/hhhkjasfj/makefun-memecoin-pitch/reward.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)

Built for the [make.fun bounty](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45).

## The pitch

> REGRET is the only asset guaranteed to go up: every holder bought the top, sold the bottom, and still checks the chart at 3 a.m. like it's a weather forecast.

## Why this works

The name and the sentence fit each other: REGRET is the one asset every
crypto trader already owns. The joke lands because it is painfully true —
buy high, sell low, then keep checking the chart at 3 a.m. as if it were a
weather forecast. It reads like a real pitch while being a confession, which
makes it quotable.

## How it is built

`main.ts` writes the pitch, exactly 158 characters with no trailing
newline, to `/output/entry.txt` (creating `/output` first if needed).
Plain JavaScript in a `.ts` file, Node 22, standard library only, no
dependencies, no network, fully deterministic.

## Run it

```sh
node main.ts
wc -m /output/entry.txt   # 158
```

## License

MIT — see `LICENSE`.
