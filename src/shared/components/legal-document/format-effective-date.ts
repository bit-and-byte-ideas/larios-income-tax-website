import type { Locale } from '../../../i18n/locales';

/** An ISO date as text: `December 23, 2026` or `23 de diciembre de 2026`. */
export function formatEffectiveDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(date),
  );
}
