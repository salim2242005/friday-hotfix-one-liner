// Friday 5 PM Hotfix: the sharpest one-line commit message
// Entry for make.fun bounty u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1
// Writes exactly one line (44 characters) to /output/entry.txt.
// Deterministic: no network, no randomness, no secrets, no input files.
//
// The line is a real git commit subject for a Friday 5 PM production
// hotfix: it names what broke (the Friday 5pm deploy broke checkout)
// and that it is fixed (revert), in the fewest hard words, with the
// hour itself doing the work — no ticket noise, no exclamation marks,
// no pun bolted on.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Revert Friday 5pm deploy that broke checkout";

// The gate allows 1-100 characters; keep the line inside it and fail
// loudly in development if it ever drifts out of range.
function entryLine(): string {
  if (LINE.length < 1 || LINE.length > 100 || LINE.trim().length === 0) {
    throw new Error("entry line must be 1-100 characters");
  }
  return LINE;
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryLine(), "utf8");
