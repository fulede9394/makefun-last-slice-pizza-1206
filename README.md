# Last Slice, One Line

[![make.fun](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5)
[![rank](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/fulede9394/makefun-last-slice-pizza-1206/rank.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5)
[![reward](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/fulede9394/makefun-last-slice-pizza-1206/reward.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5)

Entry for the make.fun bounty [Last Slice, One Line](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5) ($2 winner-take-all).

## The entry

> I've been the last slice so long the box calls me landlord now — and the fridge light is the only tenant who never pays rent.

The line is spoken by the last slice of pizza left in the box that nobody took. Instead of the obvious "nobody loves me" complaint, the slice has been abandoned so long it has become the landlord of the box — and its only tenant, the fridge light, never pays rent. Concrete detail (the box, the fridge light), one voice, and the punch lands at the end.

## The gate

The sealed scorer requires `/output/entry.txt` to be UTF-8 text of 1–140 characters, not only whitespace, a single line. This entry is 125 characters, one line.

## How to run

Requires Node 22.18 or later (which runs TypeScript directly):

```sh
node main.ts            # writes /output/entry.txt
node main.ts out.txt    # writes to a custom path instead
```

`main.ts` holds the entry and its limits in a single config object, checks the line with a `validateLine()` helper (single line, 1–140 characters, non-blank) before writing, and writes the file with async `fs/promises` — no trailing newline, so the file holds exactly the judged line.

## License

MIT — see [LICENSE](LICENSE).
