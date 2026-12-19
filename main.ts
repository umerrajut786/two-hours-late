// Design notes for this entry:
// - The joke is specific and modern (an overnight update rescheduling
//   the alarm for 'someday'), not the stock alarm-did-not-go-off line.
// - It stays believable as a flustered text: apology first, a concrete
//   ETA, and a small peace offering to close.
// Two Hours Late, One Perfect Excuse: one text to the boss, under 25
// words and at most 180 characters, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  "Sorry—woke up two hours late; my phone updated overnight and rescheduled my alarm for 'someday.' Leaving now, ETA 25 minutes, coffee's on me.";
const cap = 180;
const wordCount = entry.trim().split(/\s+/).length;
if (wordCount >= 25) {
  throw new Error(`Excuse is ${wordCount} words, not under 25.`);
}
if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
