import type { Locale } from './locales';
import { en, type MessageKey } from './messages.en';
import { es } from './messages.es';

const CATALOGS: Record<Locale, Record<MessageKey, string>> = {
  'en-US': en,
  'es-MX': es,
};

/** Looks up a UI string in a locale's catalog. */
export function translate(locale: Locale, key: MessageKey): string {
  return CATALOGS[locale][key];
}

export type { MessageKey };
