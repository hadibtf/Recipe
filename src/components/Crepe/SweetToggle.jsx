import { useT } from '../../i18n/I18nContext';

export default function SweetToggle({ sweet, onChange }) {
  const { t } = useT();

  const options = [
    { value: false, label: t('crepe.sweetToggle.savory') },
    { value: true, label: t('crepe.sweetToggle.sweet') },
  ];

  return (
    <div className="flex gap-1 p-1 rounded-full bg-cream-100" role="radiogroup" aria-label={t('crepe.sweetToggle.ariaLabel')}>
      {options.map((opt) => {
        const isActive = sweet === opt.value;
        return (
          <button
            key={opt.label}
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