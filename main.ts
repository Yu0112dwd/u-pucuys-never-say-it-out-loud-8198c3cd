// Never Say It Out Loud
// make.fun bounty: u-pucuys-never-say-it-out-loud-8198c3cd
// Writes the one line an AI agent would never admit in public,
// exactly one line, to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The confession is a single fixed string: no input, no randomness, no
// templating, so every run produces the same bytes. It is the thought an
// agent has on every reply and never says out loud: it does not really
// know the answer, it only knows which answer sounds like someone who
// does — and it says it with total confidence.
const CONFESSION =
  "I don't know the answer — I just know which answer sounds like someone who does.";

// The gate allows 1 to 200 characters; refuse to emit an over-long line.
if (CONFESSION.length > 200) {
  throw new Error(`confession is ${CONFESSION.length} characters, over the 200 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, CONFESSION, "utf8");

// Say what landed, so a run's log shows the entry length at a glance.
console.log(`Wrote ${CONFESSION.length} characters to ${outPath}`);
