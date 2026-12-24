// Alarm Clock Excuse — one guilty line, written to /output/entry.txt.
// Node standard library only; no network access.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after a first run: naming the set time (6:30) grounds the
// confession in the alarm's actual job, and the commas pace the image
// so the asteroid twist lands as the final beat.
const line =
  "Sorry, at 6:30 you were asleep in dinosaur pajamas, hugging your pillow like an egg, and I refused to be the asteroid.";

if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`entry line must be one line of 1-160 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
