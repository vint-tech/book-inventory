import { DEFAULT_LOCALE, MESSAGES, Messages } from './messages';

export type TranslateParams = Record<string, string | number>;

/**
 * Resolves a message: the chosen locale first, then the default locale, then
 * the key itself, so the UI never renders an empty string.
 */
export function translate(
  locale: string,
  key: string,
  params?: TranslateParams,
  dictionaries: Record<string, Messages> = MESSAGES
): string {
  const template =
    nonEmpty(dictionaries[locale]?.[key]) ??
    nonEmpty(dictionaries[DEFAULT_LOCALE]?.[key]) ??
    key;

  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name) =>
    name in params ? String(params[name]) : match
  );
}

function nonEmpty(value: string | undefined) {
  return value && value.trim() !== '' ? value : undefined;
}
