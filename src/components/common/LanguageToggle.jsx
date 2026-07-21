import { useT } from '../../i18n/I18nContext';

export default function LanguageToggle() {
  const { lang, setLang } = useT();

  return (
    <div
      dir="ltr"
      className="relative grid grid-cols-2 p-1 rounded-full bg-cream-100 shadow-sm isolate"
      role="group"
      aria-label="Language"
    >
      <span
        className={`absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full
                    bg-orange-500 shadow-sm transition-transform duration-150 ease-out z-0
                    ${lang === 'fa' ? 'translate-x-full' : 'translate-x-0'}`}
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`
          relative z-10 min-w-11 px-3 py-1.5 rounded-full font-body text-xs font-semibold
          transition-colors duration-150
          ${lang === 'en'
            ? 'text-white'
            : 'text-espresso-900/60 hover:text-espresso-900'
          }
        `}
        aria-label="Switch to English"
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('fa')}
        className={`
          relative z-10 min-w-11 px-3 py-1.5 rounded-full font-body text-xs font-semibold
          transition-colors duration-150
          ${lang === 'fa'
            ? 'text-white'
            : 'text-espresso-900/60 hover:text-espresso-900'
          }
        `}
        aria-label="تغییر به فارسی"
      >
        FA
      </button>
    </div>
  );
}
