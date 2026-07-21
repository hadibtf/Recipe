import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import translations from './translations';

const I18nContext = createContext(null);

const STORAGE_KEY = 'pizza-app-lang';
const SUPPORTED_LANGS = ['en', 'fa'];

function detectLanguage() {
  // 1. Check localStorage
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && SUPPORTED_LANGS.includes(stored)) return stored;
  } catch { /* localStorage unavailable */ }

  // 2. Check browser language
  const browserLang = (navigator.language || '').toLowerCase();
  if (browserLang.startsWith('fa')) return 'fa';
  if (browserLang.startsWith('en')) return 'en';

  // 3. Default to English
  return 'en';
}

function resolvePath(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(detectLanguage);

  const setLang = useCallback((newLang) => {
    if (SUPPORTED_LANGS.includes(newLang)) {
      setLangState(newLang);
      try { localStorage.setItem(STORAGE_KEY, newLang); } catch { /* ignore */ }

      // Set document direction
      document.documentElement.dir = newLang === 'fa' ? 'rtl' : 'ltr';
      document.documentElement.lang = newLang;
    }
  }, []);

  // Apply dir on initial mount
  useEffect(() => {
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback((path, replacements) => {
    let value = resolvePath(translations[lang], path);
    if (value === undefined) {
      // Fallback to English
      value = resolvePath(translations.en, path);
    }
    if (value === undefined) return path; // Return key if not found

    // Handle template replacements {{key}}
    if (typeof value === 'string' && replacements) {
      return value.replace(/\{\{(\w+)\}\}/g, (_, key) =>
        replacements[key] !== undefined ? String(replacements[key]) : `{{${key}}}`
      );
    }

    return value;
  }, [lang]);

  const value = { lang, setLang, t };

  return (
    <I18nContext.Provider value={value}>
      {children}
    </I18nContext.Provider>
  );
}

export function useT() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useT() must be used inside <I18nProvider>');
  }
  return ctx;
}

export default I18nContext;