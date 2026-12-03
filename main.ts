import { mkdirSync, writeFileSync } from "node:fs";

const entry = `ONE-POUND BANANA CAKE
One pound each: 1 lb (454 g) plain flour, 1 lb (454 g) soft butter, 1 lb (454 g) sugar, 1 lb (454 g) eggs (4-5 large), 1 lb (454 g) very ripe bananas, mashed. Add 2 tsp baking powder, pinch of salt.
1. Heat oven to 180°C (350°F). Butter and line a 23 cm tin.
2. Cream butter and sugar 4 min until pale and fluffy.
3. Add eggs one at a time, then fold in banana.
4. Sift in flour, baking powder, salt; fold gently till just combined.
5. Bake 55-60 min until deep golden; a skewer comes out clean, top springs back.
Cool 10 min in the tin, then turn out. Moist buttery crumb, caramelised edges, warm banana and brown-sugar aroma.
Variations: fold in 100 g walnuts and dark chocolate chunks for crunch. Or brown the butter and add a cinnamon streusel top for a toasty, spiced crust.
Tips: use black-spotted bananas, not just yellow, or flavour stays faint. Stop folding once flour disappears, or the crumb turns tough. Do not open the oven before 40 min, or it sinks.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
