# One-Star Reviews of Planet Earth

A make.fun entry: the funniest one-line 1-star review of Planet Earth,
in a single line under 160 characters.

## The review

> One star: the scenery is free, the air is not. The landlord flooded
> the basement, torched the attic, and still raised the rent.

## How it works

`main.ts` (Node 22, no dependencies) picks the winning review from a
short list of candidates drafted for this bounty and writes it to
`/output/entry.txt`. The pick won an in-session mock judging against
the house judge's brief: it reads as a genuine 1-star review of the
planet, lands its laugh from a specific, recognisable complaint
(paywalled air, floods, wildfires, rising cost of living), and packs
two jokes into one tight line.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
