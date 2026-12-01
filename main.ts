// Donut Duel: The 1 kg High-Protein Recipe
// Program/v1 entry: writes one complete donut recipe (1-1000 chars)
// to /output/entry.txt. The grader runs `node main.ts` on Node 22+;
// OUTPUT_DIR overrides the output directory for local testing only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = [
  "1 KG HIGH-PROTEIN DONUTS (makes 24)",
  "Mix 1000g high-protein flour, 11g instant yeast, 100g sugar, 12g salt.",
  "Warm 480ml whole milk to 35C, whisk in 2 large eggs.",
  "Combine, knead 10 min, add 80g soft butter, knead 8 min more until smooth and stretchy (windowpane test).",
  "Cover; rise 60-90 min at 26-28C until doubled.",
  "Roll 1.5cm thick, cut 8cm rings, rest 30-40 min until puffy.",
  "Fry in oil at 175C, 60-90 sec per side, until deep golden. Drain on a wire rack.",
  "Toppings: (1) Vanilla glaze - 150g icing sugar + 3 tbsp milk + 1 tsp vanilla, dip warm donuts. (2) Cinnamon sugar - 100g sugar + 2 tsp cinnamon, toss warm donuts.",
  "Tips: (1) Keep oil at 175C - cooler oil soaks in and turns donuts greasy, hotter oil burns the outside while the inside stays raw. (2) Rest dough 10 min before rolling so strong-flour gluten relaxes and rings keep their shape. (3) Cool on a rack, never paper - trapped steam makes them soggy.",
].join(" ");

const outDir = process.env.OUTPUT_DIR ?? "/output";
// Gate check (same rule as the sealed scorer): 1-1000 chars, not blank.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`entry length ${RECIPE.length} chars is outside the 1-1000 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt: ${RECIPE.length} chars`);
