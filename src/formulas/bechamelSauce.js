const BASE_OUTPUT_ML = 1000;

const BASE_INGREDIENTS = {
  milk: 1000,
  butter: 80,
  flour: 80,
  salt: 8,
  blackPepper: 1,
  nutmeg: 0.5,
};

const roundIngredient = (value) => Math.round(value * 10) / 10;

export function recipeForSauceAmount(desiredMl) {
  const scale = desiredMl / BASE_OUTPUT_ML;

  return {
    ingredients: Object.fromEntries(
      Object.entries(BASE_INGREDIENTS).map(([ingredient, amount]) => [
        ingredient,
        roundIngredient(amount * scale),
      ])
    ),
    yieldMl: Math.round(desiredMl),
  };
}
