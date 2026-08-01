import { useState, useCallback } from 'react';
import { useT } from '../../i18n/I18nContext';
import BackButton from '../common/BackButton';
import ImagePlaceholder from '../common/ImagePlaceholder';
import CrepeModeSelector from './CrepeModeSelector';
import EggInputForm from './EggInputForm';
import CrepeCountInputForm from './CrepeCountInputForm';
import SweetToggle from './SweetToggle';
import CrepeResultCard from './CrepeResultCard';
import { useCrepeCalculator } from '../../hooks/useCrepeCalculator';
import { recipeImages } from '../../data/foods';

function validateInput(rawValue) {
  if (rawValue === '' || rawValue === null || rawValue === undefined) return null;
  const num = parseFloat(rawValue);
  if (isNaN(num) || num <= 0) return 'Enter a number greater than 0';
  return null;
}

export default function CrepeScreen() {
  const { t } = useT();
  const [mode, setMode] = useState('eggs');
  const [eggCount, setEggCount] = useState('');
  const [desiredCrepes, setDesiredCrepes] = useState('');
  const [sweet, setSweet] = useState(false);

  const handleModeChange = useCallback((newMode) => {
    setMode(newMode);
    setEggCount('');
    setDesiredCrepes('');
  }, []);

  const recipe = useCrepeCalculator({
    mode,
    eggCount,
    desiredCrepes,
    sweet,
  });

  let error = null;
  if (mode === 'eggs') {
    error = eggCount !== '' ? validateInput(eggCount) : null;
  } else if (mode === 'crepes') {
    error = desiredCrepes !== '' ? validateInput(desiredCrepes) : null;
  }

  if (error) {
    error = t('crepe.validation.error');
  }

  return (
    <main className="recipe-main max-w-5xl mx-auto px-3 pt-20 pb-6 sm:px-4 sm:py-10">
      <div className="mb-6 sm:mb-8">
        <BackButton to="/" label={t('common.back')} />
      </div>

      <div className="lg:grid lg:grid-cols-2 lg:gap-10 lg:items-start">
        <div className="flex min-w-0 flex-col gap-4 sm:gap-6">
          <div className="recipe-header flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6">
            <ImagePlaceholder
              src={recipeImages.crepe}
              alt={t('crepe.title')}
              className="recipe-hero w-full h-32 sm:w-36 sm:h-36 md:w-44 md:h-44 flex-shrink-0"
            />
            <div className="flex flex-col gap-1">
              <h1 className="font-display font-semibold text-3xl sm:text-4xl text-espresso-900">
                {t('crepe.title')}
              </h1>
              <p className="font-body text-lg text-espresso-900/60">
                {t('crepe.tagline')}
              </p>
            </div>
          </div>

          <CrepeModeSelector mode={mode} onChange={handleModeChange} />

          <SweetToggle sweet={sweet} onChange={setSweet} />

          <div className="transition-opacity duration-150">
            {mode === 'eggs' && (
              <EggInputForm
                eggCount={eggCount}
                onChange={setEggCount}
                error={error}
              />
            )}
            {mode === 'crepes' && (
              <CrepeCountInputForm
                desiredCrepes={desiredCrepes}
                onChange={setDesiredCrepes}
                error={error}
              />
            )}
          </div>
        </div>

        <div className="mt-6 lg:mt-0 lg:sticky lg:top-6">
          <CrepeResultCard recipe={recipe} />
        </div>
      </div>
    </main>
  );
}
