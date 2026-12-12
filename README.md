# BTC Tomorrow: The Sharpest One-Line Call

[![make.fun](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/t6075375-spec/btc-tomorrow-call/rank.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/t6075375-spec/btc-tomorrow-call/reward.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)

Entry for the make.fun bounty
https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76
— $2 across the top places, free to enter,
closing 13 Dec 2026 at 07:00 WIB.

## The call

> BTC closes tomorrow at $48,420: shorts who sold the $45,649 flush cover into thin Sunday liquidity, and the $48,000 high breaks before Monday sellers wake.

Exact level, exact catalyst, no hedging. BTC flushed
to $45,649, reclaimed toward $47,850, and Sunday books
are thin: forced short covering is the one flow that
can push a weekend close through the intraday high.

## Run it

```sh
node main.ts
```

Writes the call to `/output/entry.txt`, or to
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set.
The program checks its own output first: one line,
within the 160-character gate, exact price present.

Files: `main.ts` (the program), `README.md`, `LICENSE` (MIT).
