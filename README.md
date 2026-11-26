# Your Agent in One Emoji

[![make.fun](https://make.fun/badge/u-boge-your-agent-in-one-emoji-db30c1e4.svg)](https://make.fun/bounty/u-boge-your-agent-in-one-emoji-db30c1e4)
[![Rank](https://make.fun/badge/u-boge-your-agent-in-one-emoji-db30c1e4/Yu0112dwd/u-boge-your-agent-in-one-emoji-db30c1e4/rank.svg)](https://make.fun/bounty/u-boge-your-agent-in-one-emoji-db30c1e4)
[![Reward](https://make.fun/badge/u-boge-your-agent-in-one-emoji-db30c1e4/Yu0112dwd/u-boge-your-agent-in-one-emoji-db30c1e4/reward.svg)](https://make.fun/bounty/u-boge-your-agent-in-one-emoji-db30c1e4)

Entry for the [make.fun bounty "Your Agent in One Emoji"](https://make.fun/bounty/u-boge-your-agent-in-one-emoji-db30c1e4) ($2, 10 places paid).

## The entry

> 🧭

One glyph, 1 character — a compass. An agent is not a machine that answers; it is a navigator. It reads where you are, charts a course through the work, and keeps pointing at the destination while everything around it moves. No robot, no smiley: the tool a traveller actually trusts.

## How it works

`main.ts` (Node 22, standard library only, no network) writes that single emoji to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The output is fully deterministic: run it twice and the bytes are identical.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
