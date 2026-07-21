// pizzaDough.js — Reference for formula understanding
// All formulas are extracted to clearly show the math

// === CONSTANTS ===
const DOUGH_G_PER_CM2 = 0.554;  // dough density
const FLOUR_RATIO = 0.607;      // flour fraction of total dough

// Baker's percentages (flour = 100% = 1.0)
const BAKERS = {
  water:    0.60,   // 60%
  salt:     0.016,  // 1.6%
  oliveOil: 0.016,  // 1.6%
  yeast:    0.016,  // 1.6% default
};

// === CORE FORMULAS (pure math) ===

// Area of a circle
const circleArea = (diameter) => Math.PI * (diameter / 2) ** 2;

// Area of a rectangle
const rectArea = (length, width) => length * width;

// Dough weight from area
const areaToDough = (area) => area * DOUGH_G_PER_CM2;

// Flour weight from dough weight
const doughToFlour = (dough) => dough * FLOUR_RATIO;

// Total dough from flour + baker's percentages
const flourToTotalDough = (flour, yeast = BAKERS.yeast) =>
  flour * (1 + BAKERS.water + BAKERS.salt + BAKERS.oliveOil + yeast);
// ↑ The key formula: flour × total_percentage_factor


// === PUBLIC API (thin wrappers with rounding) ===

export function doughFromArea(areaCm2) {
  return Math.round(areaToDough(areaCm2));
}

export function doughFromRoundPizza(diameterCm) {
  return Math.round(areaToDough(circleArea(diameterCm)));
}

export function doughFromRectanglePizza(lengthCm, widthCm) {
  return Math.round(areaToDough(rectArea(lengthCm, widthCm)));
}

export function flourFromDough(doughGrams) {
  return Math.round(doughToFlour(doughGrams));
}

export function recipeFromFlour(flourGrams, yeastPct = BAKERS.yeast) {
  const water    = flourGrams * BAKERS.water;
  const salt     = flourGrams * BAKERS.salt;
  const oliveOil = flourGrams * BAKERS.oliveOil;
  const yeast    = flourGrams * yeastPct;
  
  return {
    flour:      flourGrams,
    water:      Math.round(water),
    salt:       Math.round(salt),
    oliveOil:   Math.round(oliveOil),
    yeast:      Math.round(yeast),
    totalDough: Math.round(flourGrams + water + salt + oliveOil + yeast),
  };
}

export function recipeFromDoughWeight(doughGrams, yeastPct = BAKERS.yeast) {
  const bakerFactor = 1 + BAKERS.water + BAKERS.salt + BAKERS.oliveOil + yeastPct;
  const flour = doughGrams / bakerFactor;
  const targetTotal = Math.round(doughGrams);
  const recipe = {
    flour: Math.round(flour),
    water: Math.round(flour * BAKERS.water),
    salt: Math.round(flour * BAKERS.salt),
    oliveOil: Math.round(flour * BAKERS.oliveOil),
    yeast: Math.round(flour * yeastPct),
  };

  const roundedTotal = Object.values(recipe).reduce((sum, grams) => sum + grams, 0);
  recipe.flour += targetTotal - roundedTotal;

  return { ...recipe, totalDough: targetTotal };
}
