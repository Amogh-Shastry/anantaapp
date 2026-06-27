import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { I18nManager } from 'react-native';
import * as Localization from 'expo-localization';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_META,
  SUPPORTED_LANGUAGES,
  type LanguageCode,
} from '@ananta/types';
import { getStrings, type AppStrings } from '@ananta/i18n';
import { appStorage, StorageKeys } from '../lib/storage';

interface I18nContextValue {
  language: LanguageCode;
  strings: AppStrings;
  isRTL: boolean;
  setLanguage: (lang: LanguageCode) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function detectDeviceLanguage(): LanguageCode {
  const codes = Localization.getLocales().map((l) => l.languageCode);
  const match = codes.find((c): c is LanguageCode =>
    !!c && (SUPPORTED_LANGUAGES as readonly string[]).includes(c),
  );
  return match ?? DEFAULT_LANGUAGE;
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(detectDeviceLanguage);

  useEffect(() => {
    appStorage.get(StorageKeys.language).then((saved) => {
      if (saved && (SUPPORTED_LANGUAGES as readonly string[]).includes(saved)) {
        setLanguageState(saved as LanguageCode);
      }
    });
  }, []);

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
    void appStorage.set(StorageKeys.language, lang);
    const rtl = LANGUAGE_META[lang].dir === 'rtl';
    if (I18nManager.isRTL !== rtl) {
      I18nManager.allowRTL(rtl);
      I18nManager.forceRTL(rtl);
      // A reload is required for RTL to fully apply on native; handled by caller.
    }
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      strings: getStrings(language),
      isRTL: LANGUAGE_META[language].dir === 'rtl',
      setLanguage,
    }),
    [language, setLanguage],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within <I18nProvider>');
  return ctx;
}
