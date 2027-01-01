import { LOCALES, localizePath, type Locale } from '../../i18n/locales';
import { SITE_URL } from '../../shared/constants/site.constants';
import type { AlternateLocale } from '../../shared/models/seo.model';

/**
 * Absolute URL of an app path in a locale, used as the page's canonical and `og:url`:
 * `('/services', 'es-MX')` -> `https://www.lariosincometax.com/es/services`.
 */
export function getLocalizedUrl(path: string, locale: Locale): string {
  return `${SITE_URL}${localizePath(path, locale)}`;
}

/**
 * The hreflang alternates of an app path: one link per locale, whichever locale is showing.
 */
export function getAlternateLocales(path: string): AlternateLocale[] {
  return LOCALES.map(locale => ({ hreflang: locale, href: getLocalizedUrl(path, locale) }));
}

/** The Open Graph form of a locale: `en-US` -> `en_US`, `es-MX` -> `es_MX`. */
export function getOgLocale(locale: Locale): string {
  return locale.replace('-', '_');
}
