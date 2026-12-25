'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from 'react';

export type Language = 'id' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (idText: string, enText: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANG_EVENT = 'portfolio-lang-change';

const subscribeLang = (callback: () => void) => {
  window.addEventListener('storage', callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
};

const getLangSnapshot = (): Language => {
  try {
    const saved = localStorage.getItem('portfolio_lang');
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // Fallback if localStorage is inaccessible
  }
  return 'id';
};

const getLangServerSnapshot = (): Language => 'id';

const emptySubscribe = () => () => {};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const storedLanguage = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getLangServerSnapshot
  );

  // Use 'id' until client hydration completes to guarantee zero SSR/CSR mismatch
  const language: Language = isClient ? storedLanguage : 'id';

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    try {
      localStorage.setItem('portfolio_lang', lang);
    } catch {
      // Ignore
    }
    document.documentElement.lang = lang;
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(getLangSnapshot() === 'id' ? 'en' : 'id');
  }, [setLanguage]);

  const t = useCallback(
    (idText: string, enText: string): string => {
      return language === 'en' ? enText : idText;
    },
    [language]
  );

  const value = useMemo(
    () => ({ language, setLanguage, toggleLanguage, t }),
    [language, setLanguage, toggleLanguage, t]
  );

  return (
    <LanguageContext.Provider value={value}>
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
