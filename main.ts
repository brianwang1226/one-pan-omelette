import { writeFileSync, mkdirSync } from "node:fs";
const entry = "Smoky chorizo-Manchego omelette. Beat 3 large eggs with 1 tbsp cold water and 1/8 tsp salt, 20 seconds; dice 40g chorizo, grate 30g Manchego, chop 1 tbsp chives. Melt 1 tbsp butter in a 20cm pan, medium heat, until foaming, 30 seconds. Fry the chorizo 2 minutes until crisp, fat orange. Stir in 1/4 tsp smoked paprika, 10 seconds. Pour in the eggs and cook 60 seconds, pushing set edges to the centre. Top just wet: scatter Manchego and half the chives, fold, plate. Rest 30 seconds; the centre finishes creamy. Variation 1: swap in 60g smoked salmon, cream cheese, dill. Variation 2: meat-free, 80g mushrooms fried 3 minutes, thyme. Tips: cold water steams it fluffy; never brown the butter; lift off while the top shines — carryover heat finishes it golden, never rubbery.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
