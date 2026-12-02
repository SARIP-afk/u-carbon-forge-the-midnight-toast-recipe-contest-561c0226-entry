// Write one midnight toast recipe to /output/entry.txt.
//
// Node 22, no dependencies, deterministic, no network. The recipe is a fixed
// string: the program writes exactly these bytes on every run.
//
// The recipe (candidate a, winner of a 5-candidate head-to-head against the
// judge brief): cinnamon-sugar brulee toast — 477 characters, inside the
// 1-600 gate, verified by running the program exactly as the server does.
// One thick slice of white bread plus four ordinary pantry ingredients —
// grilled 60-90 seconds until the sugar sets into a crackling caramel crust
// like creme brulee. It beats the runner-up (b) banana foster toast on the
// judge's criteria in order: (1) both comply, one slice + max four pantry
// ingredients; (2) the shattering caramel crust is the more mouthwatering
// finish; (3) the brulee twist is the cleverer surprise; (4) no pan, no
// flipping, 2 minutes, nothing a first-time cook can get wrong; (5) exact
// quantities and step order. Full comparison:
// u-carbon-forge-the-midnight-toast-recipe-contest-561c0226-candidates.md.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "The 90-Second Midnight Brulee Toast\n" +
  "\n" +
  "One thick slice of white bread. Spread 1 tbsp softened butter edge to edge. " +
  "Mix 1 tbsp sugar, 1/2 tsp cinnamon and a drop of vanilla; shower it evenly over the butter. " +
  "Slide under a hot grill for 60-90 seconds, until the sugar melts, bubbles and sets into a crackling golden caramel crust. " +
  "Rest 30 seconds, then bite through the shattering caramel into warm cinnamon butter and soft bread beneath. " +
  "Two minutes, no pan, pure midnight luxury.";

// Gate mirror: the house gate accepts 1-600 characters of non-whitespace
// text. Fail loudly here rather than write a recipe the gate would refuse.
// Note: no trailing newline — writeFileSync writes exactly RECIPE, so the
// gated file's char count matches the count the gate measures.
if (RECIPE.length < 1 || RECIPE.length > 600 || !RECIPE.trim()) {
  throw new Error(`entry recipe is ${RECIPE.length} chars, outside the 1-600 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, { encoding: "utf-8" });
