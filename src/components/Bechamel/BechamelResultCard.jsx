import { useEffect, useRef, useState } from 'react';
import BlobCard from '../common/BlobCard';
import { useT } from '../../i18n/I18nContext';

const DOTS = {
  milk: 'bg-blue-200',
  butter: 'bg-yellow-400',
  flour: 'bg-amber-200',
  salt: 'bg-stone-300',
  blackPepper: 'bg-stone-700',
  nutmeg: 'bg-amber-700',
};

function IngredientRow({ color, label, value, unit }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <div className="flex items-center gap-2.5">
        <span className={`w-3 h-3 rounded-full flex-shrink-0 ${color}`} aria-hidden="true" />
        <span className="font-body text-espresso-900">{label}</span>
      </div>
      <span className="font-body font-semibold tabular-nums text-espresso-900">
        {value} {unit}
      </span>
    </div>
  );
}

export default function BechamelResultCard({ recipe }) {
  const { t } = useT();
  const [animate, setAnimate] = useState(false);
  const previousRecipe = useRef(null);
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    if (!recipe || recipe === previousRecipe.current) return;
    previousRecipe.current = recipe;
    setAnimate(!prefersReducedMotion.current);
    const timer = setTimeout(() => setAnimate(false), 180);
    return () => clearTimeout(timer);
  }, [recipe]);

  if (!recipe) {
    return (
      <BlobCard aria-live="polite">
        <div className="flex flex-col items-center gap-2 py-8 text-center">
          <p className="font-body text-espresso-900/60 text-lg">{t('bechamel.result.emptyTitle')}</p>
          <p className="font-body text-sm text-espresso-900/40">{t('bechamel.result.emptySubtitle')}</p>
        </div>
      </BlobCard>
    );
  }

  const rows = ['milk', 'butter', 'flour', 'salt', 'blackPepper', 'nutmeg'];

  return (
    <BlobCard
      aria-live="polite"
      aria-label={t('bechamel.result.ariaLabel')}
      className={animate ? 'animate-rise' : ''}
    >
      <h3 className="font-display font-semibold text-xl text-espresso-900 mb-4">
        {t('bechamel.result.heading')}
      </h3>
      <div className="flex flex-col">
        {rows.map((key) => (
          <IngredientRow
            key={key}
            color={DOTS[key]}
            label={t(`bechamel.result.ingredients.${key}`)}
            value={recipe.ingredients[key]}
            unit={key === 'milk' ? 'ml' : 'g'}
          />
        ))}
      </div>
      <hr className="my-3 border-cream-50" />
      <div className="flex items-center justify-between">
        <span className="font-body font-bold text-espresso-900">{t('bechamel.result.yield')}</span>
        <span className="font-body font-bold text-lg tabular-nums text-espresso-900">
          {recipe.yieldMl} ml
        </span>
      </div>
      <p className="mt-4 font-body text-xs text-espresso-900/50 italic">
        {t('bechamel.result.seasoningTip')}
      </p>
    </BlobCard>
  );
}
