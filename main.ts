// The Funniest One-Line Excuse Your Coffee Machine Gave
// for Being Slow on Monday
//
// The machine speaks in first person. No stock excuses allowed:
// no "warming up", no "need a break", no "I hate Mondays".
// The joke has to be coffee-specific and land in one breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Candidates considered, and why they lost:
//  - Beans unionizing over the weekend: funny, but the union
//    angle is well-worn territory for appliance humor.
//  - Steam wand calling in emotionally unavailable: decent,
//    but it blames a part instead of owning the slowness.
//  - Beans in couples therapy after sharing a bag: cute,
//    yet it never quite explains the slow drip.
// The winner below reframes the delay as bureaucratic care:
// the grinder is not slow, it is conducting exit interviews.
// That twist is fresh, quotable, and unmistakably coffee.
const candidates: string[] = [
  "I'm not slow — on Mondays every bean gets a tiny exit interview before the grinder, and somehow they all brought feedback.",
  "My steam wand called in emotionally unavailable, so we're doing this at drip speed.",
  "Sorry, the beans spent the weekend sealed in one bag and now they're in couples therapy.",
];

const chosen: string = candidates[0];

// The competition caps the excuse at 160 characters; enforce
// it here so a future edit can never silently break the rules.
const MAX_CHARS = 160;
if (chosen.length > MAX_CHARS) {
  throw new Error(
    `Excuse is ${chosen.length} characters; the limit is ${MAX_CHARS}.`,
  );
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath: string = join(outputDir, "entry.txt");
writeFileSync(outputPath, chosen + "\n", "utf8");

console.log(`Wrote ${chosen.length}-character excuse to ${outputPath}`);
