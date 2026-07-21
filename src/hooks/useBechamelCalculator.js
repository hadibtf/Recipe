import { useMemo } from 'react';
import { recipeForSauceAmount } from '../formulas/bechamelSauce';

export function useBechamelCalculator(desiredAmount) {
  return useMemo(() => {
    const amount = parseFloat(desiredAmount);
    if (isNaN(amount) || amount <= 0) return null;
    return recipeForSauceAmount(amount);
  }, [desiredAmount]);
}
