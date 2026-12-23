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

interface SingleLocalePage {
  /** The one language the page exists in. */
  locale: Locale;
  /** The page shown instead when switching to another language. */
  fallback: string;
}

/**
 * Pages that exist in one language only (every other page exists in all of them).
 * Online booking is for the San Diego office only, so `/appointments` is on the English
 * site only; switching a visitor on it to Spanish shows the Spanish contact page
 * (the Tijuana office) instead.
 */
const SINGLE_LOCALE_PAGES: Readonly<Record<string, SingleLocalePage>> = {
  '/appointments': { locale: 'en-US', fallback: '/contact' },
};

/**
 * Looks a path up in `SINGLE_LOCALE_PAGES` the way React Router matches routes: ignoring case
 * and a trailing slash, so `/Appointments/` is the same page as `/appointments`.
 */
function getSingleLocalePage(path: string): SingleLocalePage | undefined {
  const normalized = path.toLowerCase().replace(/(.)\/+$/, '$1');
  return SINGLE_LOCALE_PAGES[normalized];
}

/** The locales an app path (without locale prefix) exists in. */
export function getPageLocales(path: string): readonly Locale[] {
  const page = getSingleLocalePage(path);
  return page ? [page.locale] : LOCALES;
}

/** Whether an app path (without locale prefix) exists in a locale. */
export function isPageAvailable(path: string, locale: Locale): boolean {
  return getPageLocales(path).includes(locale);
}

/**
 * The app path to show for `path` in `locale`: the same page, or its fallback where the
 * page does not exist in that language. `('/appointments', 'es-MX')` -> `/contact`.
 */
export function getPageInLocale(path: string, locale: Locale): string {
  return isPageAvailable(path, locale) ? path : (getSingleLocalePage(path)?.fallback ?? '/');
}
