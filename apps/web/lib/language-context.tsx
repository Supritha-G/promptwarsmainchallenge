'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { DICTIONARY } from './i18n/dictionary';
import type { LanguageCode } from './types';

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  t: (typeof DICTIONARY)['en'];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<LanguageCode>('en');

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, t: DICTIONARY[language] }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}
