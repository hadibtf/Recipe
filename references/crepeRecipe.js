// crepeRecipe.js — Reference for formula understanding
// All ratios based on 1 egg as the anchor unit

// === CONSTANTS (per 1 egg) ===
const BASE = {
  egg: 1,              // anchor unit
  flour: 60,           // grams
  milk: 180,           // milliliters
  butter: 15,          // grams/ml (1 tablespoon ≈ 15g)
  salt: 0.5,           // grams (a pinch ≈ 0.5g)
  sugar: 5,            // grams (1 teaspoon, optional)
  vanilla: 0.5,        // grams (optional)
};

// Yield per batch
const CREPES_PER_BATCH = 4.5;  // 4-5 crepes per 1-egg batch
const BATTER_PER_CREPE = 60;   // ml per crepe (1/4 cup ≈ 60ml)

// Total batter volume (approximate)
const totalBatterVolume = (eggs) =>
  (BASE.milk * eggs) + (BASE.flour * eggs * 0.5) + (BASE.butter * eggs);
// Flour ~doubles in volume when mixed, milk+butter stay similar
// Simplified: ~240ml total batter per egg


// === CORE FORMULAS ===

// Scale all ingredients by number of eggs
const scaleByEggs = (eggCount) => ({
  eggs: eggCount,
  flour: BASE.flour * eggCount,
  milk: BASE.milk * eggCount,
  butter: BASE.butter * eggCount,
  salt: BASE.salt * eggCount,
  sugar: BASE.sugar * eggCount,    // optional
  vanilla: BASE.vanilla * eggCount, // optional
});

// Estimate number of crepes from egg count
const eggsToCrepes = (eggs) => Math.round(eggs * CREPES_PER_BATCH);

// Estimate eggs needed for desired crepes
const crepesToEggs = (desiredCrepes) => Math.ceil(desiredCrepes / CREPES_PER_BATCH);

// Calculate batter per crepe for portion control
const batterPerCrepe = () => BATTER_PER_CREPE; // 60ml = ~1/4 cup


// === PUBLIC API ===

/**
 * Get full recipe for given number of eggs
 * @param {number} eggs - Number of eggs (1 egg = ~4-5 crepes)
 * @param {Object} options
 * @param {boolean} options.sweet - Include sugar and vanilla
 * @returns {Object} Recipe with ingredients and estimated yield
 */
export function recipeForEggs(eggs = 1, { sweet = false } = {}) {
  const base = scaleByEggs(eggs);
  
  return {
    ingredients: {
      flour: `${base.flour}g (½ cup per egg)`,
      milk: `${base.milk}ml (¾ cup per egg)`,
      eggs: `${eggs} large egg(s)`,
      butter: `${base.butter}g/ml (${eggs} tbsp)`,
      salt: `${base.salt.toFixed(1)}g (pinch per egg)`,
      ...(sweet && {
        sugar: `${base.sugar}g (${eggs} tsp)`,
        vanilla: `${base.vanilla.toFixed(1)}g`,
      }),
    },
    yield: {
      estimatedCrepes: eggsToCrepes(eggs),
      batterPerCrepe: `${BATTER_PER_CREPE}ml (~1/4 cup)`,
      totalBatter: `${Math.round(totalBatterVolume(eggs))}ml approx`,
    },
    instructions: [
      "Beat egg(s)",
      "Add milk, mix",
      "Add flour + salt, whisk until smooth (no lumps)",
      "Add melted butter/oil, mix",
      "Heat non-stick pan, lightly grease",
      `Pour ~${BATTER_PER_CREPE}ml (1/4 cup) batter, swirl quickly`,
      "Cook 30-60 sec per side",
      "If batter too thick: add 15-30ml (1-2 tbsp) milk per egg",
    ],
    consistencyTip: "Batter should be thinner than pancake batter — should easily swirl to coat pan"
  };
}

/**
 * Calculate recipe needed for a desired number of crepes
 * @param {number} desiredCrepes - How many crepes you want
 * @param {Object} options
 * @param {boolean} options.sweet - Include sugar and vanilla
 * @returns {Object} Recipe with exact scaling
 */
export function recipeForCrepeCount(desiredCrepes, options = {}) {
  const eggs = crepesToEggs(desiredCrepes);
  const recipe = recipeForEggs(eggs, options);
  
  return {
    ...recipe,
    requested: desiredCrepes,
    actualYield: eggsToCrepes(eggs),
    note: `Need ${eggs} egg(s) for ~${eggsToCrepes(eggs)} crepes (requested ${desiredCrepes})`,
  };
}

/**
 * Quick reference: batter consistency check
 * @param {number} flourGrams 
 * @param {number} milkMl 
 * @returns {string} Consistency assessment
 */
export function checkConsistency(flourGrams, milkMl) {
  const ratio = milkMl / flourGrams;
  if (ratio < 2.5) return "Too thick — add more milk";
  if (ratio > 3.5) return "Too thin — add more flour";
  return "Good consistency (~3:1 milk:flour)";
}


// === EXAMPLES ===
console.log("1 egg recipe:", recipeForEggs(1));
console.log("Sweet crepes:", recipeForEggs(2, { sweet: true }));
console.log("Need 8 crepes:", recipeForCrepeCount(8));
console.log("Need 15 crepes:", recipeForCrepeCount(15));


// Export for agent/app usage
export {
  scaleByEggs,
  eggsToCrepes,
  crepesToEggs,
  batterPerCrepe,
  recipeForEggs,
  recipeForCrepeCount,
  checkConsistency,
};