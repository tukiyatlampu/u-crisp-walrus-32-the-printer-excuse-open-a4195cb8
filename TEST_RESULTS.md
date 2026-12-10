# Test results

Recorded from a real local run on 2026-12-10 (Node v24.22.1 locally;
the program uses only built-in `fs`/`path` modules and no syntax
beyond Node 22, matching the harness runtime).

## Command

```sh
MAKEFUN_OUTPUT_DIR=/tmp/printer-excuse-out node main.ts
cat /tmp/printer-excuse-out/entry.txt
wc -c /tmp/printer-excuse-out/entry.txt entry.txt .makefun/owner.json
stat -c '%a %s %n' /tmp/printer-excuse-out/entry.txt
cmp /tmp/printer-excuse-out/entry.txt entry.txt
```

## Output

```text
wrote 108 characters to /tmp/printer-excuse-out/entry.txt
exit=0
My report's due at noon, but the printer sent HR my draft resignation and now only prints for current staff.
108 /tmp/printer-excuse-out/entry.txt
108 entry.txt
 58 .makefun/owner.json
644 108 /tmp/printer-excuse-out/entry.txt
CMP-IDENTICAL
```

A second run into the same directory also exited 0 and left exactly
one file, `entry.txt` (mode 644, 108 bytes) — the atomic
temp-file-plus-rename write is idempotent and leaves no temp files.

## Gate checklist

- [x] `/output/entry.txt` written via `$MAKEFUN_OUTPUT_DIR`,
      falling back to `/output` when the variable is unset
- [x] UTF-8 text, 108 characters — inside the 1–160 gate
- [x] Single line, no newline characters, not only whitespace
- [x] Validated before writing and read back byte-for-byte after
- [x] Mode 0644 set on the temp file before the atomic rename,
      so a grader running as a different user can read it
- [x] Zero dependencies, no network, no install step
- [x] `.makefun/owner.json` present, 58 bytes
- [x] Secret scan clean (no keys, tokens, passwords, or private
      key material anywhere in the package)

## How the line was chosen

Brainstormed widely, then judged head-to-head in three harsh
passes. The surviving mechanism: a concrete noon deadline, the
printer acting on its own (sending the draft resignation to HR),
and a refusal that follows directly from that act. Stock material
(paper jams, toner, error codes, driver updates) was rejected
throughout, as were leaks that never explained why the printer
refuses the current urgent job.
