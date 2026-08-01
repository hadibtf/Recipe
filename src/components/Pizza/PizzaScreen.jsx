import { useState, useCallback } from 'react';
import { useT } from '../../i18n/I18nContext';
import BackButton from '../common/BackButton';
import ImagePlaceholder from '../common/ImagePlaceholder';
import ShapeModeSelector from './ShapeModeSelector';
import RoundInputForm from './RoundInputForm';
import RectangleInputForm from './RectangleInputForm';
import DoughWeightInputForm from './DoughWeightInputForm';
import YeastSlider from './YeastSlider';
import RecipeResultCard from './RecipeResultCard';
import { usePizzaCalculator } from '../../hooks/usePizzaCalculator';
import { recipeImages } from '../../data/foods';

function validateInput(rawValue) {
  if (rawValue === '' || rawValue === null || rawValue === undefined) return null;
  const num = parseFloat(rawValue);
  if (isNaN(num) || num <= 0) return 'Enter a number greater than 0';
  return null;
}

export default function PizzaScreen() {
  const { t } = useT();
  const [mode, setMode] = useState('round');
  const [diameter, setDiameter] = useState('');
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [doughWeight, setDoughWeight] = useState('');
  const [yeastPct, setYeastPct] = useState(1.6);

  const handleModeChange = useCallback((newMode) => {
    setMode(newMode);
    setDiameter('');
    setLength('');
    setWidth('');
    setDoughWeight('');
  }, []);

  const recipe = usePizzaCalculator({
    mode,
    diameter,
    length,
    width,
    doughWeight,
    yeastPct,
  });

  let error = null;
  if (mode === 'round') {
    error = diameter !== '' ? validateInput(diameter) : null;
  } else if (mode === 'rectangle') {
    const lengthError = length !== '' ? validateInput(length) : null;
    const widthError = width !== '' ? validateInput(width) : null;
    error = lengthError || widthError || null;
  } else if (mode === 'doughWeight') {
    error = doughWeight !== '' ? validateInput(doughWeight) : null;
  }

  // Translate validation error
  if (error) {
    error = t('pizza.validation.error');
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
              src={recipeImages.pizza}
              alt={t('pizza.title')}
              className="recipe-hero w-full h-32 sm:w-36 sm:h-36 md:w-44 md:h-44 flex-shrink-0"
            />
            <div className="flex flex-col gap-1">
              <h1 className="font-display font-semibold text-3xl sm:text-4xl text-espresso-900">
                {t('pizza.title')}
              </h1>
              <p className="font-body text-lg text-espresso-900/60">
                {t('pizza.tagline')}
              </p>
            </div>
          </div>

          <ShapeModeSelector mode={mode} onChange={handleModeChange} />

          <div className="transition-opacity duration-150">
            {mode === 'round' && (
              <RoundInputForm
                diameter={diameter}
                onChange={setDiameter}
                error={error}
              />
            )}
            {mode === 'rectangle' && (
              <RectangleInputForm
                length={length}
                width={width}
                onChangeLength={setLength}
                onChangeWidth={setWidth}
                error={error}
              />
            )}
            {mode === 'doughWeight' && (
              <DoughWeightInputForm
                doughWeight={doughWeight}
                onChange={setDoughWeight}
                error={error}
              />
            )}
          </div>

          <YeastSlider yeastPct={yeastPct} onChange={setYeastPct} />
        </div>

        <div className="mt-6 lg:mt-0 lg:sticky lg:top-6">
          <RecipeResultCard recipe={recipe} />
        </div>
      </div>
    </main>
  );
}
