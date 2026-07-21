import { useMemo } from 'react';
import {
  doughFromRoundPizza,
  doughFromRectanglePizza,
  flourFromDough,
  recipeFromDoughWeight,
  recipeFromFlour,
} from '../formulas/pizzaDough';

export function usePizzaCalculator({ mode, diameter, length, width, doughWeight, yeastPct }) {
  return useMemo(() => {
    const yeastFraction = yeastPct / 100; // UI shows 1.6 (%), formula expects 0.016

    let flourGrams = null;

    if (mode === 'round') {
      const d = parseFloat(diameter);
      if (d > 0) flourGrams = flourFromDough(doughFromRoundPizza(d));
    } else if (mode === 'rectangle') {
      const l = parseFloat(length);
      const w = parseFloat(width);
      if (l > 0 && w > 0) flourGrams = flourFromDough(doughFromRectanglePizza(l, w));
    } else if (mode === 'doughWeight') {
      const doughGrams = parseFloat(doughWeight);
      if (doughGrams > 0) return recipeFromDoughWeight(doughGrams, yeastFraction);
    }

    if (!flourGrams || flourGrams <= 0) return null;

    return recipeFromFlour(flourGrams, yeastFraction);
  }, [mode, diameter, length, width, doughWeight, yeastPct]);
}
