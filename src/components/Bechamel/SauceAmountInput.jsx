import { useT } from '../../i18n/I18nContext';

export default function SauceAmountInput({ desiredAmount, onChange, error }) {
  const { t } = useT();

  return (
    <div className="flex flex-col gap-2 rounded-blob bg-cream-100 p-5">
      <label htmlFor="bechamel-amount" className="font-body font-semibold text-espresso-900">
        {t('bechamel.amountInput.label')}
      </label>
      <div className="flex items-center gap-2">
        <input
          id="bechamel-amount"
          type="number"
          min="1"
          step="any"
          inputMode="decimal"
          value={desiredAmount}
          onChange={(event) => onChange(event.target.value)}
          placeholder={t('bechamel.amountInput.placeholder')}
          className={`
            w-full px-4 py-3 rounded-full font-body text-lg text-espresso-900
            bg-cream-50 border-2 transition-colors duration-150
            focus:outline-none focus:ring-2 focus:ring-orange-500
            ${error ? 'border-orange-500' : 'border-cream-50 focus:border-orange-500'}
          `}
        />
        <span className="font-body text-espresso-900/60 text-sm whitespace-nowrap">
          {t('bechamel.amountInput.unit')}
        </span>
      </div>
      {error && <p className="font-body text-sm text-orange-700" role="alert">{error}</p>}
      <p className="font-body text-xs text-espresso-900/50">
        {t('bechamel.amountInput.hint')}
      </p>
    </div>
  );
}
