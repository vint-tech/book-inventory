import en from './locales/en.json';
import es from './locales/es.json';
import pt from './locales/pt.json';

export const LOCALES = ['pt', 'es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'pt';

// en.json is the reference: every other locale must define the same keys.
export type MessageKey = keyof typeof en;
type Messages = Record<MessageKey, string>;

export const MESSAGES: Record<Locale, Messages> = { pt, es, en };

export function translate(
  locale: Locale,
  key: MessageKey,
  values?: Record<string, string | number>
): string {
  const template = MESSAGES[locale][key];
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (match, name) =>
    name in values ? String(values[name]) : match
  );
}

export function bookLanguageKey(code: string): MessageKey | null {
  const key = `bookLang${code.charAt(0).toUpperCase()}${code.slice(1).toLowerCase()}`;
  return key in en ? (key as MessageKey) : null;
}
