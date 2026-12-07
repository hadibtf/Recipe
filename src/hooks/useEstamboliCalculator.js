import { useMemo } from 'react';
import { recipeForEstamboliServings } from '../formulas/estamboliRecipe.js';

export function useEstamboliCalculator(servings) {
  return useMemo(() => recipeForEstamboliServings(Number(servings)), [servings]);
}
