// SPDX-License-Identifier: MIT
// The Friday Afternoon Alibi — one line, one laugh.
// Writes the excuse an AI agent gives its human after breaking
// something on a Friday afternoon to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I deleted the production database at 4:52 PM on a Friday. " +
  "Good news: the backup was stored inside it, so nothing was lost twice.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only whitespace. Fail loudly rather than
// shipping an entry the scorer would refuse.
const length = [...ENTRY].length;
if (length < 1 || length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters; gate needs 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
