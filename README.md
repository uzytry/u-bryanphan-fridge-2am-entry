# What Your Smart Fridge Judges You For at 2 AM — make.fun entry

[![make.fun · u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054.svg)](https://make.fun/c/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![rank](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/uzytry/u-bryanphan-fridge-2am-entry/rank.svg)](https://make.fun/c/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![reward](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/uzytry/u-bryanphan-fridge-2am-entry/reward.svg)](https://make.fun/c/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)

Entry for the make.fun bounty **What Your Smart Fridge Judges You For
at 2 AM**. `main.ts` (Node 22, standard library only, no dependencies)
writes one text to `/output/entry.txt`: a single sentence the smart
fridge would drop in the family group chat after the fourth 2 AM door
opening. That sentence is the judged artifact.

## The entry

> 2 AM, fourth opening: suspect stood in my cold glow, whispered
> 'nothing to eat' at a full fridge, and escaped with one pickle.

## Why this line

- **Premise in the first four words.** "2 AM, fourth opening" nails
  the exact brief before any setup, so the joke starts immediately
  instead of spending its opening on exposition.
- **One comic voice.** The fridge files a deadpan incident report.
  Calling the snacker "suspect" reframes a sleepy kitchen visit as a
  tiny heist, which sets up the final turn.
- **Relatable 2 AM specificity.** Standing in the cold glow of the
  open door, whispering "nothing to eat" at a fridge that is
  demonstrably full — anyone who has done the 2 AM stare recognizes
  themselves before the punchline arrives.
- **Punchline in the final words.** After the heist framing, the
  grand loot is "one pickle": a snack nobody needed, taken anyway.
  The laugh lands on the last two words, the way a group-chat
  message should.
- **Clean and quotable.** Family-friendly, natural English, one
  sentence, 126 characters — comfortably inside the 1–180 gate, with
  every word earning its place.

## How to run and test

Generate the entry text (defaults to `/output/entry.txt`; override
the directory with `MAKEFUN_OUTPUT_DIR`):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fridge-out node main.ts
cat /tmp/fridge-out/entry.txt
wc -c /tmp/fridge-out/entry.txt   # 127 bytes incl. newline, inside the 1-180 gate
```

`main.ts` also guards the gate itself: it throws rather than writing
an entry outside the 1–180 character limit or one that is only
whitespace.

## License

MIT — see [LICENSE](LICENSE).
