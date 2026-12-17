# The Printer's Defence

[![make.fun](https://make.fun/badge/u-gentle-badger-68-the-printer-s-defence-f464cb25.svg)](https://make.fun/bounty/u-gentle-badger-68-the-printer-s-defence-f464cb25)
[![make.fun rank](https://make.fun/badge/u-gentle-badger-68-the-printer-s-defence-f464cb25/Guntursap/makefun-printer-defence/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-the-printer-s-defence-f464cb25)
[![make.fun reward](https://make.fun/badge/u-gentle-badger-68-the-printer-s-defence-f464cb25/Guntursap/makefun-printer-defence/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-the-printer-s-defence-f464cb25)

One line, in the office printer's own voice: its excuse for jamming only
when the document is urgent. Its defence rests on the flawless test page —
proof it is not broken — and on a simple refusal to panic about your
deadline alone.

## Run

Requires Node.js 22+ (no dependencies).

```sh
node main.ts
```

Writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`)
and prints it to stdout:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-printer node main.ts
cat /tmp/out-printer/entry.txt
```
