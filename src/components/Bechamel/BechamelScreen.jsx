import { useState } from 'react';
import { useT } from '../../i18n/I18nContext';
import { useBechamelCalculator } from '../../hooks/useBechamelCalculator';
import BackButton from '../common/BackButton';
import ImagePlaceholder from '../common/ImagePlaceholder';
import SauceAmountInput from './SauceAmountInput';
import BechamelResultCard from './BechamelResultCard';
import { recipeImages } from '../../data/foods';

export default function BechamelScreen() {
  const { t } = useT();
  const [desiredAmount, setDesiredAmount] = useState('');
  const parsedAmount = parseFloat(desiredAmount);
  const error = desiredAmount !== '' && (isNaN(parsedAmount) || parsedAmount <= 0)
    ? t('bechamel.validation.error')
    : null;
  const recipe = useBechamelCalculator(desiredAmount);

  return (
    <main className="recipe-main max-w-5xl mx-auto px-3 pt-20 pb-6 sm:px-4 sm:py-10">
      <div className="mb-6 sm:mb-8">
        <BackButton to="/" label={t('common.back')} />
      </div>
      <div className="lg:grid lg:grid-cols-2 lg:gap-10 lg:items-start">
        <div className="flex min-w-0 flex-col gap-4 sm:gap-6">
          <div className="recipe-header flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6">
            <ImagePlaceholder
              src={recipeImages.bechamel}
              alt={t('bechamel.title')}
              className="recipe-hero w-full h-32 sm:w-36 sm:h-36 md:w-44 md:h-44 flex-shrink-0"
            />
            <div className="flex flex-col gap-1">
              <h1 className="font-display font-semibold text-3xl sm:text-4xl text-espresso-900">
                {t('bechamel.title')}
              </h1>
              <p className="font-body text-lg text-espresso-900/60">{t('bechamel.tagline')}</p>
            </div>
          </div>
          <SauceAmountInput
            desiredAmount={desiredAmount}
            onChange={setDesiredAmount}
            error={error}
          />
        </div>
        <div className="mt-6 lg:mt-0 lg:sticky lg:top-6">
          <BechamelResultCard recipe={recipe} />
        </div>
      </div>
    </main>
  );
}
