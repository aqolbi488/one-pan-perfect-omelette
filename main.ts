import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Golden Garden Omelette (serves 1, 20cm pan)
Need: 3 eggs, 1 tbsp milk, 1/2 tsp salt, 1/4 tsp pepper, 10g butter, 30g grated Gruyère, 40g spinach, 4 cherry tomatoes halved.
1. Whisk eggs, milk, salt, pepper 30 sec, just blended, not foamy.
2. Medium heat: melt butter 1 min till foaming, not brown.
3. Add spinach+tomatoes; cook 1 min till wilted, spread evenly.
4. Low heat: pour in eggs; wait 20 sec, then push edges in every 10 sec for 1 min, tilting pan to fill gaps.
5. At ~2 min, top glossy but set: scatter cheese, fold in half, slide onto plate, rest 30 sec.
Variations: 1) Smoked salmon: skip spinach/tomato; add 40g salmon, 20g cream cheese dots, 1 tsp dill, then fold. 2) Spicy mushroom: fry 60g sliced mushrooms 3 min on medium-high first; swap Gruyère for 25g feta + pinch chilli flakes.
Tips: 1) Room-temp eggs, gentle whisk: tender, not rubbery. 2) Low heat; golden = foaming butter, never brown. 3) Fold while centre glossy; carryover heat finishes it. Overcooking = rubbery.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
