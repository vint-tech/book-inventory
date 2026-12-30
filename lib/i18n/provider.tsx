'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  DEFAULT_LOCALE,
  Locale,
  MessageKey,
  translate,
} from '@/lib/i18n/messages';

type Values = Record<string, string | number>;

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey, values?: Values) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const HTML_LANG: Record<Locale, string> = {
  pt: 'pt-BR',
  es: 'es',
  en: 'en',
};

// The locale lives only in memory: the provider sits in the root layout, so it
// survives client-side navigation but every new visit starts in the default.
export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale];
  }, [locale]);

  const t = useCallback(
    (key: MessageKey, values?: Values) => translate(locale, key, values),
    [locale]
  );

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used within I18nProvider');
  return context;
}

// For server components, which cannot call the hook directly.
export function T({ id, values }: { id: MessageKey; values?: Values }) {
  return <>{useI18n().t(id, values)}</>;
}
