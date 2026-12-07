import { useT } from '../../i18n/I18nContext';

export default function ServingsInput({ servings, onChange, error }) {
  const { t } = useT();

  return (
    <div className="flex flex-col gap-2 rounded-blob bg-cream-100 p-5">
      <label htmlFor="estamboli-servings" className="font-body font-semibold text-espresso-900">
        {t('estamboli.servings')}
      </label>
      <input
        id="estamboli-servings"
        type="number"
        min="1"
        step="1"
        inputMode="numeric"
        value={servings}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'estamboli-servings-error' : undefined}
        className={`w-full px-4 py-3 rounded-full font-body text-lg text-espresso-900
          tabular-nums bg-cream-50 border-2 transition-colors duration-150
          focus:outline-none focus:ring-2 focus:ring-orange-500
          ${error ? 'border-orange-500' : 'border-cream-50 focus:border-orange-500'}`}
      />
      {error && (
        <p id="estamboli-servings-error" className="font-body text-sm text-espresso-900" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
