import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "3:00 pm. it's Mugsy, your desk mug. empty since 2:47 — 13 minutes watching you refill your water bottle twice. traitor behavior. one coffee. we're good.";

// Gate: entry must be <= 160 characters; verified by running node main.ts.
const LIMIT = 160;

if (ENTRY.length > LIMIT) {
  throw new Error(`Entry is ${ENTRY.length} characters; limit is ${LIMIT}.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`${ENTRY.length}/${LIMIT} characters`);
console.log(ENTRY);
