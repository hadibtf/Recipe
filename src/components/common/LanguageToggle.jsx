import { useT } from '../../i18n/I18nContext';

export default function LanguageToggle() {
  const { lang, setLang } = useT();

  return (
    <div className="flex items-center gap-1 p-1 rounded-full bg-cream-100 shadow-sm">
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`
          px-3 py-1.5 rounded-full font-body text-xs font-semibold
          transition-colors duration-150
          ${lang === 'en'
            ? 'bg-orange-500 text-white'
            : 'text-espresso-900/60 hover:text-espresso-900 hover:bg-cream-50'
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
          px-3 py-1.5 rounded-full font-body text-xs font-semibold
          transition-colors duration-150
          ${lang === 'fa'
            ? 'bg-orange-500 text-white'
            : 'text-espresso-900/60 hover:text-espresso-900 hover:bg-cream-50'
          }
        `}
        aria-label="تغییر به فارسی"
      >
        FA
      </button>
    </div>
  );
}