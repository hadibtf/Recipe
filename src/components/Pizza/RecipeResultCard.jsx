import { useEffect, useRef, useState } from 'react';
import { useT } from '../../i18n/I18nContext';
import BlobCard from '../common/BlobCard';

const INGREDIENT_DOTS = {
  flour: 'bg-amber-400',
  water: 'bg-blue-400',
  salt: 'bg-stone-300',
  oliveOil: 'bg-green-500',
  yeast: 'bg-orange-300',
};

function IngredientRow({ iconKey, label, grams }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <div className="flex items-center gap-2.5">
        <span
          className={`w-3 h-3 rounded-full inline-block flex-shrink-0 ${INGREDIENT_DOTS[iconKey] || 'bg-espresso-900/30'}`}
          aria-hidden="true"
        />
        <span className="font-body text-espresso-900">{label}</span>
      </div>
      <span className="font-body font-semibold tabular-nums text-espresso-900">
        {grams} g
      </span>
    </div>
  );
}

export default function RecipeResultCard({ recipe }) {
  const { t } = useT();
  const [animate, setAnimate] = useState(false);
  const [prevRecipe, setPrevRecipe] = useState(null);
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
  }, []);

  useEffect(() => {
    if (recipe && recipe !== prevRecipe) {
      setAnimate(!prefersReducedMotion.current);
      setPrevRecipe(recipe);
      const timer = setTimeout(() => setAnimate(false), 180);
      return () => clearTimeout(timer);
    }
  }, [recipe, prevRecipe]);

  if (!recipe) {
    return (
      <BlobCard aria-live="polite">
        <div className="flex flex-col items-center gap-2 py-8 text-center">
          <p className="font-body text-espresso-900/60 text-lg">
            {t('pizza.recipeResult.emptyTitle')}
          </p>
          <p className="font-body text-sm text-espresso-900/40">
            {t('pizza.recipeResult.emptySubtitle')}
          </p>
        </div>
      </BlobCard>
    );
  }

  const ingredientLabels = {
    flour: t('pizza.recipeResult.ingredients.flour'),
    water: t('pizza.recipeResult.ingredients.water'),
    salt: t('pizza.recipeResult.ingredients.salt'),
    oliveOil: t('pizza.recipeResult.ingredients.oliveOil'),
    yeast: t('pizza.recipeResult.ingredients.yeast'),
  };

  const rows = [
    { key: 'flour', grams: recipe.flour },
    { key: 'water', grams: recipe.water },
    { key: 'salt', grams: recipe.salt },
    { key: 'oliveOil', grams: recipe.oliveOil },
    { key: 'yeast', grams: recipe.yeast },
  ];

  return (
    <BlobCard
      aria-live="polite"
      aria-label={t('pizza.recipeResult.ariaLabel')}
      className={animate ? 'animate-rise' : ''}
    >
      <h3 className="font-display font-semibold text-xl text-espresso-900 mb-4">
        {t('pizza.recipeResult.heading')}
      </h3>

      <div className="flex flex-col">
        {rows.map((row) => (
          <IngredientRow
            key={row.key}
            iconKey={row.key}
            label={ingredientLabels[row.key]}
            grams={row.grams}
          />
        ))}
      </div>

      <hr className="my-3 border-cream-50" />

      <div className="flex items-center justify-between">
        <span className="font-body font-bold text-espresso-900">{t('pizza.recipeResult.total')}</span>
        <span className="font-body font-bold text-lg tabular-nums text-espresso-900">
          {recipe.totalDough} g
        </span>
      </div>
    </BlobCard>
  );
}