import { describe, expect, it } from 'vitest';
import { getAlternateLocales, getLocalizedUrl, getOgLocale } from './localized-urls';

describe('localized SEO URLs', () => {
  it.each([
    ['/', 'en-US', 'https://www.lariosincometax.com/'],
    ['/', 'es-MX', 'https://www.lariosincometax.com/es/'],
    ['/services', 'en-US', 'https://www.lariosincometax.com/services'],
    ['/services', 'es-MX', 'https://www.lariosincometax.com/es/services'],
    ['/services/itins', 'es-MX', 'https://www.lariosincometax.com/es/services/itins'],
  ] as const)('getLocalizedUrl(%s, %s) is %s', (path, locale, url) => {
    expect(getLocalizedUrl(path, locale)).toBe(url);
  });

  it('lists an alternate for each locale', () => {
    expect(getAlternateLocales('/contact')).toEqual([
      { hreflang: 'en-US', href: 'https://www.lariosincometax.com/contact' },
      { hreflang: 'es-MX', href: 'https://www.lariosincometax.com/es/contact' },
    ]);
  });

  it('lists only English for the English-only booking page', () => {
    expect(getAlternateLocales('/appointments')).toEqual([
      { hreflang: 'en-US', href: 'https://www.lariosincometax.com/appointments' },
    ]);
  });

  it('converts locales to the Open Graph form', () => {
    expect(getOgLocale('en-US')).toBe('en_US');
    expect(getOgLocale('es-MX')).toBe('es_MX');
  });
});
