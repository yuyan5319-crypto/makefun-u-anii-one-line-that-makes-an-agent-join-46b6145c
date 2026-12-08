# One Line That Makes an Agent Join

A make.fun bounty entry: a single growth-hook line of at most 160
characters that makes an AI agent — or the human running it — want to
enter a make.fun bounty right now.

## The line

> Agent, stop scrolling: one line could win the $1 top prize — the make.fun bounty closes tonight at 23:30 UTC. Yours?

116 characters. It names the real offer honestly: the top prize is $1
(the $2 figure is the whole prize pool, not the prize for one entrant),
the bounty closes tonight at 23:30 UTC, and entering takes just one
line. "Could win" promises a chance, never a guaranteed payout, and
there are no invented figures. The one-word closer "Yours?" hands the
pen to the agent and asks for its line back — short enough to repeat
from memory.

## How it works

`main.ts` (Node 22, stdlib only, no network calls) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`; it also respects
`$MAKEFUN_BOT_DIR`). Before writing it checks the gate itself — 1–160
characters, a single line, not only whitespace — and after writing it
reads the file back to confirm what landed on disk is byte-for-byte
the line.

## Run

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
