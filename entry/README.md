[![programmer-horoscope](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/ovokai/programmer-horoscope-20261202/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/ovokai/programmer-horoscope-20261202/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

# Funniest One-Line Programmer Horoscope

Entry for the [Funniest One-Line Programmer Horoscope](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7) bounty on make.fun — one original horoscope line for a programmer, under 160 characters. Nothing is built and nothing runs; the line is the whole work.

## The horoscope

> The stars advise against pushing to main today — not because of fate, but because Dave is on holiday, and only Dave knows what that cron job does.

146 characters, written for this entry.

## How it works

`main.ts` (Node 22, zero dependencies, standard library only) validates the line — 1 to 159 characters, not only whitespace, a single line — then writes it to `/output/entry.txt`.

## Run it

```sh
node entry/main.ts
```

In the sandbox the program writes to `/output/entry.txt`. For a local check, point it elsewhere:

```sh
ENTRY_OUTPUT=/tmp/entry.txt node entry/main.ts
```
