import { useT } from '../../i18n/I18nContext';

export default function RectangleInputForm({ length, width, onChangeLength, onChangeWidth, error }) {
  const { t } = useT();

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="pizza-length"
          className="font-body font-semibold text-sm text-espresso-900"
        >
          {t('pizza.rectangleInput.lengthLabel')}
        </label>
        <input
          id="pizza-length"
          type="number"
          inputMode="decimal"
          min="0"
          step="any"
          value={length}
          onChange={(e) => onChangeLength(e.target.value)}
          placeholder={t('pizza.rectangleInput.lengthPlaceholder')}
          className={`
            w-full px-4 py-3 rounded-full bg-cream-100
            font-body text-espresso-900 placeholder:text-espresso-900/40
            border-2 transition-colors duration-150
            ${error
              ? 'border-orange-500'
              : 'border-transparent focus:border-orange-500'
            }
          `}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="pizza-width"
          className="font-body font-semibold text-sm text-espresso-900"
        >
          {t('pizza.rectangleInput.widthLabel')}
        </label>
        <input
          id="pizza-width"
          type="number"
          inputMode="decimal"
          min="0"
          step="any"
          value={width}
          onChange={(e) => onChangeWidth(e.target.value)}
          placeholder={t('pizza.rectangleInput.widthPlaceholder')}
          className={`
            w-full px-4 py-3 rounded-full bg-cream-100
            font-body text-espresso-900 placeholder:text-espresso-900/40
            border-2 transition-colors duration-150
            ${error
              ? 'border-orange-500'
              : 'border-transparent focus:border-orange-500'
            }
          `}
        />
      </div>
      {error && (
        <p className="font-body text-sm text-orange-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}