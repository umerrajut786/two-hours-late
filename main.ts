// Two-hours-late excuse: apology, concrete ETA, peace offering.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const entry: string =
  "Sorry—woke up two hours late; my phone updated overnight and rescheduled my alarm for 'someday.' Leaving now, ETA 25 minutes, coffee's on me.";
// Why this wording, in detail:
// - Opening with Sorry owns the lateness before any explanation.
// - Two hours is stated plainly, matching the brief exactly.
// - The overnight update is a modern, checkable-feeling culprit.
// - Rescheduled for 'someday' is the joke: vague, funny, believable.
// - Leaving now signals the problem is already being fixed.
// - A 25-minute ETA is concrete enough for a boss to plan around.
// - Coffee's on me closes with a small peace offering, not grovelling.
// - No exclamation marks: calm reads more professional than panicked.
// - One sentence-ish text mirrors how people actually message bosses.
// - Word and character caps are enforced below, not just hoped for.
const cap = 180;
const wordCount = entry.trim().split(/\s+/).length;
if (wordCount >= 25) throw new Error(`Not under 25 words: ${wordCount}`);
if (entry.length > cap) throw new Error(`Over ${cap} chars: ${entry.length}`);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
