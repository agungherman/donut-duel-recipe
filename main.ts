import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `FLUFFY 1 KG HIGH-PROTEIN DONUTS (MAKES 24)
Dough: 1000 g high-protein flour, 12 g instant yeast, 90 g sugar, 18 g salt, 3 eggs (150 g), 420 ml warm milk (40°C), 70 g butter, 2 tsp vanilla.
1. Mix flour, yeast, sugar and salt. Add milk, eggs, vanilla; mix, rest 15 min.
2. Knead 10 min until smooth. Add butter; knead 5 min more until it stretches thin without tearing (windowpane test).
3. Proof 60 min warm until doubled.
4. Roll 1.5 cm thick, cut rings, proof 30 min until puffy.
5. Fry at 170-175°C, 60-90 sec per side, until golden. Drain on a rack.
Toppings: (1) Vanilla glaze: 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts. (2) Cinnamon sugar: 150 g sugar, 2 tsp cinnamon; toss warm donuts.
Tips: 1. Keep oil at 170-175°C and fry 3-4 at a time, so donuts stay crisp, never greasy. 2. Proof warm (25-28°C); poke test: dough springs back slowly when ready. 3. Rest strong flour 15 min after mixing so gluten relaxes for a soft, tender crumb; eat the same day.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
