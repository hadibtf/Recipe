import { useState } from 'react';
import baseRecipe from '../../../estamboli.json';
import estamboliImage from '../../assets/estamboli.webp';
import { useEstamboliCalculator } from '../../hooks/useEstamboliCalculator';
import { useT } from '../../i18n/I18nContext';
import BackButton from '../common/BackButton';
import ImagePlaceholder from '../common/ImagePlaceholder';
import EstamboliResultCard from './EstamboliResultCard';
import EstamboliSteps from './EstamboliSteps';
import ServingsInput from './ServingsInput';

export default function EstamboliScreen() {
  const { t, lang } = useT();
  const [servings, setServings] = useState(String(baseRecipe.baseServings));
  const recipe = useEstamboliCalculator(servings);
  const error = servings !== '' && !recipe ? t('estamboli.invalidServings') : null;
  const { format } = new Intl.NumberFormat(lang);
  const title = t('foods.estamboli.name');

  const times = [
    { label: 'preparationTime', minutes: baseRecipe.preparationTimeMinutes },
    { label: 'cookingTime', minutes: baseRecipe.cookingTimeMinutes },
  ];

  return (
    <main className="recipe-main max-w-5xl mx-auto px-3 pt-20 pb-6 sm:px-4 sm:py-10">
      <div className="mb-6 sm:mb-8">
        <BackButton to="/" label={t('common.back')} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-x-10 lg:items-start">
        <div className="flex min-w-0 flex-col gap-4 sm:gap-6">
          <div className="recipe-header flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6">
            <ImagePlaceholder
              src={estamboliImage}
              alt={title}
              className="recipe-hero w-full h-32 sm:w-36 sm:h-36 md:w-44 md:h-44 flex-shrink-0
                [@media(orientation:landscape)_and_(max-height:520px)_and_(max-width:900px)]:!size-28"
            />
            <div className="flex min-w-0 flex-col gap-1">
              <h1 className="font-display font-semibold text-3xl sm:text-4xl text-espresso-900">
                {title}
              </h1>
              <p className="font-body text-lg text-espresso-900/60">
                {t('foods.estamboli.tagline')}
              </p>
              <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-2 font-body text-sm text-espresso-900">
                {times.map(({ label, minutes }) => (
                  <div key={label}>
                    <dt className="text-espresso-900/70">{t(`estamboli.${label}`)}</dt>
                    <dd className="font-semibold tabular-nums">
                      <time dateTime={`PT${minutes}M`}>
                        {t('estamboli.minutes', { value: format(minutes) })}
                      </time>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <ServingsInput servings={servings} onChange={setServings} error={error} />
        </div>
        <div className="min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-2">
          <EstamboliResultCard recipe={recipe} />
        </div>
        <div className="min-w-0 lg:col-start-1 lg:row-start-2">
          <EstamboliSteps />
        </div>
      </div>
    </main>
  );
}
