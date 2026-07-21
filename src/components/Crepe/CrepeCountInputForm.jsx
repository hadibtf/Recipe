import { useT } from '../../i18n/I18nContext';

export default function CrepeCountInputForm({ desiredCrepes, onChange, error }) {
  const { t } = useT();

  return (
    <div className="flex flex-col gap-2 rounded-blob bg-cream-100 p-5">
      <label htmlFor="crepe-count-input" className="font-body font-semibold text-espresso-900">
        {t('crepe.crepeCountInput.label')}
      </label>
      <div className="flex items-center gap-2">
        <input
          id="crepe-count-input"
          type="number"
          min="1"
          step="1"
          inputMode="numeric"
          value={desiredCrepes}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t('crepe.crepeCountInput.placeholder')}
          className={`
            w-full px-4 py-3 rounded-full font-body text-lg text-espresso-900
            bg-cream-50 border-2 transition-colors duration-150
            focus:outline-none focus:ring-2 focus:ring-orange-500
            ${error ? 'border-orange-500' : 'border-cream-50 focus:border-orange-500'}
          `}
        />
        <span className="font-body text-espresso-900/60 text-sm whitespace-nowrap">{t('crepe.crepeCountInput.unit')}</span>
      </div>
      {error && (
        <p className="font-body text-sm text-orange-700" role="alert">
          {error}
        </p>
      )}
      <p className="font-body text-xs text-espresso-900/50">
        {t('crepe.crepeCountInput.hint')}
      </p>
    </div>
  );
}