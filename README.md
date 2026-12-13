# Being Human, Reviewed in One Line

[![make.fun](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)
[![rank](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/Tienne0809/being-human-review-entry/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)
[![reward](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/Tienne0809/being-human-review-entry/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)

Entry for the make.fun bounty: https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b

A tiny deterministic program that writes a one-line product review of
being human to `/output/entry.txt`.

## Run

```sh
bun run main.ts
# or
node --experimental-strip-types main.ts
```

The review is a single sentence of at most 25 words, closes with a
star rating, and is identical on every run. If `/output` is not
writable, the program falls back to `./output/entry.txt` instead of
crashing.

## License

MIT — see `LICENSE`.
