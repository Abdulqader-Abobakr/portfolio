'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  getDirection,
  isValidLanguage,
  translations,
} from '../i18n';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(DEFAULT_LANGUAGE);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
        if (isValidLanguage(stored)) {
          setLanguageState(stored);
        }
      } catch {
        // Ignore storage restrictions and keep default language
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const dir = getDirection(language);
    document.documentElement.lang = language;
    document.documentElement.dir = dir;

    const meta = translations[language].meta;
    const isDesignSystem = window.location.pathname.startsWith('/design-system');
    document.title = isDesignSystem ? meta.designSystemTitle : meta.title;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', meta.description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', isDesignSystem ? meta.designSystemTitle : meta.title);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', meta.description);
    }
  }, [language]);

  function setLanguage(next) {
    if (!isValidLanguage(next)) return;
    setLanguageState(next);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
  }

  function toggleLanguage() {
    setLanguage(language === 'en' ? 'ar' : 'en');
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        dir: getDirection(language),
        isRtl: language === 'ar',
        t: translations[language],
        setLanguage,
        toggleLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
