# Hot Take — make.fun entry

[![competition](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/toirant/u-pucuys-hot-take-adf310bb/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/toirant/u-pucuys-hot-take-adf310bb/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)

Entry for the [Hot Take](https://make.fun/bounty/u-pucuys-hot-take-adf310bb) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` writes a single original hot take — one line, 97 characters — to `/output/entry.txt`. The program is fully deterministic: the same fixed line is written on every run, after a built-in validation gate checks it is 1–199 characters, a single line, a single sentence ending in a period, free of hedging words, and explicitly about AI coding agents.

## The take

> AI coding agents have turned senior engineers into proofreaders who approve code they never read.

Senior engineers used to write the code and review each other's work; with agents, the review step is now the job — and it is routinely skipped, with diffs approved on trust instead of on reading.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22+ (runs TypeScript directly). No dependencies, no network.
