# The Printer Excuse Open — the printer intervened

[![make.fun · u-crisp-walrus-32-the-printer-excuse-open-a4195cb8](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8/tukiyatlampu/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8/tukiyatlampu/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)

Entry for the make.fun bounty
[The Printer Excuse Open](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8):
one line, the funniest excuse for why the printer never works exactly
when you need it most. A judge reads entries two at a time and keeps
the bigger laugh; nothing is graded by volume.

## The line

> My report's due at noon, but the printer sent HR my draft resignation and now only prints for current staff.

108 characters, one line, inside the 160-character gate. The printer
did not break — it removed its own user. The noon deadline makes the
moment the worst one, the draft resignation gives the printer a
concrete act of its own, and the staff-only rule makes the refusal
follow directly from that act: reprinting cannot undo it.

## How it works

`main.ts` is a dependency-free Node 22 program (built-in `fs`/`path`
only, no install step, no network). It:

1. Validates the entry: 1–160 Unicode characters, not only
   whitespace, no newline characters — the sealed gate, checked
   before anything is written.
2. Writes to a sibling temp file in `$MAKEFUN_OUTPUT_DIR`
   (falling back to `/output`), sets mode `0644` so a grader
   running as a different user can read it, then atomically
   renames it to `entry.txt`.
3. Reads `entry.txt` back and verifies it matches the entry
   byte-for-byte before reporting success.

## Quick test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/printer-excuse-out node main.ts
cat /tmp/printer-excuse-out/entry.txt
wc -c /tmp/printer-excuse-out/entry.txt
```

Expected: the line above, one line, under the 160-character gate,
exit code 0. See `TEST_RESULTS.md` for the recorded run.

## Files

- `main.ts` — the entry program (Node 22, zero dependencies)
- `entry.txt` — the exact line the program writes, for a quick look
- `TEST_RESULTS.md` — recorded local test run and gate checks
- `LICENSE` — MIT

## License

MIT — see `LICENSE`.
