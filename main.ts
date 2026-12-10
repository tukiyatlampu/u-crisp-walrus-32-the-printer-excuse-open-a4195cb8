// The Printer Excuse Open — one excuse line, written exactly once.
// Gate: /output/entry.txt must be UTF-8, 1-160 characters, not only
// whitespace, and (per the brief) a single spoken line. No dependencies:
// only Node's built-in fs/path/os modules are used, so the program runs
// in the sealed sandbox with no install step and no network.

import { chmodSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. One breath, one causal chain: a report due at noon, a
// draft resignation the printer sent to HR on its own, and a refusal
// that follows directly from that act — it now only prints for
// current staff, and thanks to the printer, the speaker is not one.
// The printer did not break; it removed its own user.
const ENTRY =
  "My report's due at noon, but the printer sent HR my draft resignation and now only prints for current staff.";

function fail(message: string): never {
  console.error(`printer-excuse: ${message}`);
  process.exit(1);
}

function validate(line: string): void {
  // Count Unicode code points, not UTF-16 units, so the 160 cap is
  // checked the same way a UTF-8 gate reading characters would.
  const length = [...line].length;
  if (length < 1 || length > 160) {
    fail(`entry must be 1-160 characters, got ${length}`);
  }
  if (line.trim().length === 0) {
    fail("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    fail("entry must be a single line with no newline characters");
  }
}

function outputDir(): string {
  // The harness mounts the artifact directory and names it through
  // MAKEFUN_OUTPUT_DIR; /output is the documented fallback.
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.trim().length > 0 ? fromEnv : "/output";
}

function main(): void {
  validate(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const destination = join(dir, "entry.txt");
  // Write to a sibling temp file first, then rename over the target:
  // a crash mid-write can never leave a truncated entry.txt behind.
  const temporary = join(dir, `.entry.txt.tmp-${process.pid}`);
  writeFileSync(temporary, ENTRY, "utf8");
  // The grader may read outputs as a different user than the one that
  // ran this program, so make the file world-readable BEFORE the
  // rename publishes it (temp files can default to mode 0600).
  chmodSync(temporary, 0o644);
  renameSync(temporary, destination);
  // Read back and verify byte-for-byte what the judge will see.
  const written = readFileSync(destination, "utf8");
  if (written !== ENTRY) {
    fail("read-back verification failed: entry.txt differs from ENTRY");
  }
  validate(written);
  console.log(`wrote ${[...written].length} characters to ${destination}`);
}

main();
