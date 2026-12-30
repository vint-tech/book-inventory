import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LOCALES, MESSAGES } from './messages';
import { translate } from './translate';

test('defaults are Portuguese strings and locales are pt/en/es', () => {
  assert.deepEqual([...LOCALES], ['pt', 'en', 'es']);
  assert.equal(translate('pt', 'filters.clearAll'), 'Limpar todos os filtros');
});

test('returns the text of the chosen locale', () => {
  assert.equal(translate('en', 'filters.clearAll'), 'Clear all filters');
  assert.equal(translate('es', 'filters.clearAll'), 'Borrar todos los filtros');
});

test('falls back to the default locale when a translation is missing', () => {
  const dictionaries = {
    pt: { greeting: 'Olá' },
    es: {},
  };
  assert.equal(translate('es', 'greeting', undefined, dictionaries), 'Olá');
});

test('treats blank translations as missing', () => {
  const dictionaries = { pt: { greeting: 'Olá' }, es: { greeting: '  ' } };
  assert.equal(translate('es', 'greeting', undefined, dictionaries), 'Olá');
});

test('falls back to the key, never an empty string', () => {
  assert.equal(translate('es', 'unknown.key'), 'unknown.key');
  assert.equal(translate('xx', 'filters.clearAll'), 'Limpar todos os filtros');
});

test('interpolates params', () => {
  assert.equal(translate('en', 'book.pages', { count: 3 }), '3 pages');
  assert.equal(translate('en', 'book.pages', {}), '{count} pages');
});

test('every locale defines the same keys as the default locale', () => {
  const keys = Object.keys(MESSAGES.pt).sort();
  for (const locale of LOCALES) {
    assert.deepEqual(Object.keys(MESSAGES[locale]).sort(), keys, locale);
  }
});
