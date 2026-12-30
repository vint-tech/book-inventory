import pt from './locales/pt.json';
import en from './locales/en.json';
import es from './locales/es.json';

export const LOCALES = ['pt', 'en', 'es'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'pt';

// Each language is listed under its own name so it is recognizable
// regardless of the current interface language.
export const LOCALE_NAMES: Record<Locale, string> = {
  pt: 'Português',
  en: 'English',
  es: 'Español',
};

export const HTML_LANG: Record<Locale, string> = {
  pt: 'pt-BR',
  en: 'en',
  es: 'es',
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export type Messages = Record<string, string>;

export const MESSAGES: Record<Locale, Messages> = { pt, en, es };
