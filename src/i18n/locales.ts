/**
 * Supported locales and URL helpers.
 *
 * English is served from the site root (`/`), Spanish from the `/es/` prefix
 * (`/es/`, `/es/services`, ...). Both locales ship in one build: the locale is
 * derived from the URL, so every page has a stable, crawlable URL per language.
 */
export const LOCALES = ['en-US', 'es-MX'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en-US';

/** URL prefix of the Spanish site. */
export const SPANISH_PREFIX = '/es';

export function isSpanishPath(pathname: string): boolean {
  return pathname === SPANISH_PREFIX || pathname.startsWith(`${SPANISH_PREFIX}/`);
}

/** Returns the locale a URL path belongs to. */
export function getLocaleFromPath(pathname: string): Locale {
  return isSpanishPath(pathname) ? 'es-MX' : 'en-US';
}

/** Removes the locale prefix: `/es/services` -> `/services`, `/es` -> `/`. */
export function stripLocalePrefix(pathname: string): string {
  if (!isSpanishPath(pathname)) return pathname || '/';
  const rest = pathname.slice(SPANISH_PREFIX.length);
  return rest.startsWith('/') ? rest : `/${rest}`;
}

/**
 * Builds the URL of an app path in a locale: `('/services', 'es-MX')` -> `/es/services`.
 * The Spanish home page keeps its trailing slash (`/es/`).
 */
export function localizePath(path: string, locale: Locale): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return locale === 'es-MX' ? `${SPANISH_PREFIX}${normalized}` : normalized;
}
