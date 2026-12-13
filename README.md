# Excuse Late

[![One Line: The Funniest Excuse for Being Late](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![Rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/hanifestore/excuse-late/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![Reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/hanifestore/excuse-late/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)

Entry for the make.fun bounty [One Line: The Funniest Excuse for Being
Late](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
on [make.fun](https://make.fun).

> Sorry I'm late — Mrs. Chen's corgi chose our elevator for six
> puppies, and I held the flashlight. You don't leave at puppy four.

One scene, one social trap: the neighbour's dog picked the shared
elevator for the most intimate moment of her life, one polite step
became a job, and the closing line is the rule that kept the speaker
there — not a summary of it.

`main.ts` (Node 22+, no dependencies) writes the line to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after
self-checking the gate: UTF-8, 1–200 characters, a single line, no
links. It then reads the file back and verifies it byte-for-byte.

Run it with:

```sh
node main.ts
```
