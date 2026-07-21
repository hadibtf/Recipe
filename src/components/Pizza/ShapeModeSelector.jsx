import { useT } from '../../i18n/I18nContext';

const modes = [
  { id: 'round', key: 'pizza.shapeMode.round' },
  { id: 'rectangle', key: 'pizza.shapeMode.rectangle' },
  { id: 'doughWeight', key: 'pizza.shapeMode.doughWeight' },
];

export default function ShapeModeSelector({ mode, onChange }) {
  const { t } = useT();

  return (
    <div
      className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2"
      role="radiogroup"
      aria-label={t('pizza.shapeMode.ariaLabel')}
    >
      {modes.map((m) => {
        const isActive = mode === m.id;
        return (
          <button
            key={m.id}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onChange(m.id)}
            className={`
              min-w-0 px-3 sm:px-4 py-2 rounded-full font-body font-semibold text-sm
              transition-colors duration-150
              ${m.id === 'doughWeight' ? 'col-span-2' : ''}
              ${isActive
                ? 'bg-orange-500 text-white'
                : 'bg-cream-100 text-espresso-900 hover:bg-orange-500/20'
              }
            `}
          >
            {t(m.key)}
          </button>
        );
      })}
    </div>
  );
}
