import { useT } from '../../i18n/I18nContext';

export default function CrepeModeSelector({ mode, onChange }) {
  const { t } = useT();

  const options = [
    { value: 'eggs', label: t('crepe.modeSelector.byEggs') },
    { value: 'crepes', label: t('crepe.modeSelector.byCrepes') },
  ];

  return (
    <div className="flex gap-1 p-1 rounded-full bg-cream-100" role="radiogroup" aria-label={t('crepe.modeSelector.ariaLabel')}>
      {options.map((opt) => {
        const isActive = mode === opt.value;
        return (
          <button
            key={opt.value}
            role="radio"
            aria-checked={isActive}
            onClick={() => onChange(opt.value)}
            className={`
              flex-1 px-4 py-2 rounded-full font-body text-sm font-semibold transition-colors duration-150
              ${isActive
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-espresso-900/60 hover:text-espresso-900 hover:bg-cream-50'
              }
            `}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}