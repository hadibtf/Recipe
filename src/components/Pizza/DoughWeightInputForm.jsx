import { useT } from '../../i18n/I18nContext';

export default function DoughWeightInputForm({ doughWeight, onChange, error }) {
  const { t } = useT();

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor="pizza-dough-weight"
        className="font-body font-semibold text-sm text-espresso-900"
      >
        {t('pizza.doughWeightInput.label')}
      </label>
      <input
        id="pizza-dough-weight"
        type="number"
        inputMode="decimal"
        min="0"
        step="any"
        value={doughWeight}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t('pizza.doughWeightInput.placeholder')}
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
      {error && (
        <p className="font-body text-sm text-orange-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
