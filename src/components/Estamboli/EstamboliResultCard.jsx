import { useT } from '../../i18n/I18nContext';
import BlobCard from '../common/BlobCard';

const ingredientGroups = [
  { id: 'rice', color: 'bg-amber-400' },
  { id: 'tuna', color: 'bg-orange-500' },
];

export default function EstamboliResultCard({ recipe }) {
  const { t, lang } = useT();
  const { format } = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 });

  return (
    <BlobCard aria-live="polite">
      <h2 className="font-display font-semibold text-xl text-espresso-900 mb-4">
        {t('estamboli.ingredientsHeading')}
      </h2>
      {recipe ? (
        <div key={recipe.servings} className="motion-safe:animate-rise">
          {ingredientGroups.map(({ id, color }) => (
            <section key={id} className="mb-4">
              <h3 className="font-body font-bold text-espresso-900 mb-1">
                {t(`estamboli.groups.${id}`)}
              </h3>
              <ul>
                {recipe.ingredients.filter(({ group }) => group === id).map((ingredient) => (
                  <li key={ingredient.id} className="flex flex-wrap items-center gap-x-4 py-1.5">
                    <span className="flex items-center gap-2.5">
                      <span className={`w-3 h-3 rounded-full shrink-0 ${color}`} aria-hidden="true" />
                      {t(`estamboli.ingredients.${ingredient.id}`)}
                    </span>
                    <span className="ms-auto font-semibold tabular-nums">
                      {format(ingredient.amount)} {t(`estamboli.units.${ingredient.unit}`)}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <dl className="flex flex-wrap items-baseline gap-x-4 border-t border-cream-50 pt-3 font-bold">
            <dt>{t('estamboli.yield')}</dt>
            <dd className="ms-auto text-lg tabular-nums">
              {format(recipe.estimatedCookedWeightGrams)} {t('estamboli.units.g')}
            </dd>
          </dl>
        </div>
      ) : (
        <p className="py-6 text-center font-body text-espresso-900/70">
          {t('estamboli.emptyResult')}
        </p>
      )}
    </BlobCard>
  );
}
