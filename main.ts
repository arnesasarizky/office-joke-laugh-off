import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line office joke: a first-person confession about the reply-all
// mechanism — the inbox game nobody wins, measured in emails per day.
const JOKE =
  "My review says I exceed expectations at replying all — 47 emails a day, zero decisions made, and the only person promoted was the guy who started the thread.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate check: the entry must be 1–200 characters of UTF-8 text.
if (JOKE.length < 1 || JOKE.length > 200) {
  throw new Error(`entry is ${JOKE.length} chars, must be 1–200`);
}
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
