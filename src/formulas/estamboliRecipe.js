import baseRecipe from '../../estamboli.json' with { type: 'json' };

export function recipeForEstamboliServings(servings) {
  if (!Number.isSafeInteger(servings) || servings <= 0) return null;

  const scale = servings / baseRecipe.baseServings;

  return {
    servings,
    ingredients: baseRecipe.ingredients.map(({ id, amount, unit, group }) => ({
      id,
      amount: amount * scale,
      unit,
      group,
    })),
    estimatedCookedWeightGrams: baseRecipe.estimatedCookedWeightGrams * scale,
  };
}
