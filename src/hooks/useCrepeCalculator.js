import { useMemo } from 'react';
import {
  recipeForEggs,
  recipeForCrepeCount,
} from '../formulas/crepeRecipe';

export function useCrepeCalculator({ mode, eggCount, desiredCrepes, sweet }) {
  return useMemo(() => {
    if (mode === 'eggs') {
      const eggs = parseFloat(eggCount);
      if (isNaN(eggs) || eggs <= 0) return null;
      return recipeForEggs(eggs, { sweet });
    }

    if (mode === 'crepes') {
      const count = parseFloat(desiredCrepes);
      if (isNaN(count) || count <= 0) return null;
      return recipeForCrepeCount(count, { sweet });
    }

    return null;
  }, [mode, eggCount, desiredCrepes, sweet]);
}