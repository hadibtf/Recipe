import { useEffect, useRef, useState } from 'react';
import { Wheat, Droplet, Egg, CookingPot } from 'lucide-react';
import { useT } from '../../i18n/I18nContext';
import BlobCard from '../common/BlobCard';

function IngredientRow({ icon, label, value, unit }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <div className="flex items-center gap-2.5">
        {icon}
        <span className="font-body text-espresso-900">{label}</span>
      </div>
      <span className="font-body font-semibold tabular-nums text-espresso-900">
        {value} {unit}
      </span>
    </div>
  );
}

export default function CrepeResultCard({ recipe }) {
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
            {t('crepe.recipeResult.emptyTitle')}
          </p>
          <p className="font-body text-sm text-espresso-900/40">
            {t('crepe.recipeResult.emptySubtitle')}
          </p>
        </div>
      </BlobCard>
    );
  }

  const { ingredients, yield: yieldData, note, consistencyTip } = recipe;

  const ingredientLabels = {
    flour: t('crepe.recipeResult.ingredients.flour'),
    milk: t('crepe.recipeResult.ingredients.milk'),
    eggs: t('crepe.recipeResult.ingredients.eggs'),
    butter: t('crepe.recipeResult.ingredients.butter'),
    sugar: t('crepe.recipeResult.ingredients.sugar'),
    vanilla: t('crepe.recipeResult.ingredients.vanilla'),
    salt: t('crepe.recipeResult.ingredients.salt'),
  };

  const ingredientRows = [
    { icon: <Wheat size={16} className="text-amber-400 flex-shrink-0" />, label: ingredientLabels.flour, value: ingredients.flour, unit: 'g' },
    { icon: <Droplet size={16} className="text-blue-400 flex-shrink-0" />, label: ingredientLabels.milk, value: ingredients.milk, unit: 'ml' },
    { icon: <Egg size={16} className="text-yellow-500 flex-shrink-0" />, label: ingredientLabels.eggs, value: ingredients.eggs, unit: '' },
    { icon: <CookingPot size={16} className="text-amber-600 flex-shrink-0" />, label: ingredientLabels.butter, value: ingredients.butter, unit: 'g' },
  ];

  if (ingredients.sugar !== undefined) {
    ingredientRows.push({
      icon: <div className="w-4 h-4 rounded-full bg-pink-300 flex-shrink-0" aria-hidden="true" />,
      label: ingredientLabels.sugar,
      value: ingredients.sugar,
      unit: 'g',
    });
  }
  if (ingredients.vanilla !== undefined) {
    ingredientRows.push({
      icon: <div className="w-4 h-4 rounded-full bg-amber-100 flex-shrink-0" aria-hidden="true" />,
      label: ingredientLabels.vanilla,
      value: ingredients.vanilla,
      unit: 'g',
    });
  }

  ingredientRows.push({
    icon: <div className="w-4 h-4 rounded-full bg-stone-300 flex-shrink-0" aria-hidden="true" />,
    label: ingredientLabels.salt,
    value: ingredients.salt,
    unit: 'g',
  });

  // Translate the note using template
  let translatedNote = null;
  if (recipe.note) {
    // The recipe.note comes from recipeForCrepeCount in formulas
    // We parse it or use the template from translations
    const noteMatch = recipe.note && typeof recipe.note === 'string'
      ? recipe.note.match(/Need (\d+) egg\(s\) for ~(\d+) crepes \(requested (\d+)\)/)
      : null;
    if (noteMatch) {
      translatedNote = t('crepe.recipeResult.noteTemplate', {
        eggs: noteMatch[1],
        yield: noteMatch[2],
        requested: noteMatch[3],
      });
    } else {
      translatedNote = recipe.note; // fallback
    }
  }

  return (
    <BlobCard
      aria-live="polite"
      aria-label={t('crepe.recipeResult.ariaLabel')}
      className={animate ? 'animate-rise' : ''}
    >
      <h3 className="font-display font-semibold text-xl text-espresso-900 mb-4">
        {t('crepe.recipeResult.heading')}
      </h3>

      {translatedNote && (
        <p className="font-body text-sm text-espresso-900/70 mb-4 px-3 py-2 rounded-full bg-cream-100">
          {translatedNote}
        </p>
      )}

      <div className="flex flex-col">
        {ingredientRows.map((row, idx) => (
          <IngredientRow
            key={idx}
            icon={row.icon}
            label={row.label}
            value={row.value}
            unit={row.unit}
          />
        ))}
      </div>

      <hr className="my-3 border-cream-50" />

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-body text-espresso-900/70">{t('crepe.recipeResult.yield.estimatedCrepes')}</span>
          <span className="font-body font-semibold tabular-nums text-espresso-900">
            {yieldData.estimatedCrepes}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-body text-espresso-900/70">{t('crepe.recipeResult.yield.batterPerCrepe')}</span>
          <span className="font-body font-semibold tabular-nums text-espresso-900">
            {yieldData.batterPerCrepe} ml
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-body text-espresso-900/70">{t('crepe.recipeResult.yield.totalBatter')}</span>
          <span className="font-body font-semibold tabular-nums text-espresso-900">
            ~{yieldData.totalBatter} ml
          </span>
        </div>
      </div>

      <p className="mt-4 font-body text-xs text-espresso-900/50 italic">
        {t('crepe.recipeResult.consistencyTip')}
      </p>
    </BlobCard>
  );
}