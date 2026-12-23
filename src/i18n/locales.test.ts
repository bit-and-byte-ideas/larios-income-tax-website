import { describe, expect, it } from 'vitest';
import {
  LOCALES,
  getLocaleFromPath,
  getPageInLocale,
  getPageLocales,
  isPageAvailable,
  isSpanishPath,
  localizePath,
  stripLocalePrefix,
} from './locales';

describe('locales', () => {
  it.each([
    ['/', false],
    ['/services', false],
    ['/es', true],
    ['/es/', true],
    ['/es/services/itins', true],
    ['/espanol', false],
  ])('isSpanishPath(%s) is %s', (path, expected) => {
    expect(isSpanishPath(path)).toBe(expected);
  });

  it('derives the locale from the path', () => {
    expect(getLocaleFromPath('/contact')).toBe('en-US');
    expect(getLocaleFromPath('/es/contact')).toBe('es-MX');
  });

  it.each([
    ['/es', '/'],
    ['/es/', '/'],
    ['/es/services', '/services'],
    ['/services', '/services'],
    ['', '/'],
  ])('stripLocalePrefix(%s) is %s', (path, expected) => {
    expect(stripLocalePrefix(path)).toBe(expected);
  });

  it.each([
    ['/', 'en-US', '/'],
    ['/', 'es-MX', '/es/'],
    ['/services', 'es-MX', '/es/services'],
    ['contact', 'en-US', '/contact'],
  ] as const)('localizePath(%s, %s) is %s', (path, locale, expected) => {
    expect(localizePath(path, locale)).toBe(expected);
  });
});

describe('page locales', () => {
  it('has every page in every locale by default', () => {
    expect(getPageLocales('/services')).toEqual(LOCALES);
    expect(isPageAvailable('/contact', 'es-MX')).toBe(true);
  });

  it('has the booking page in English only (San Diego office)', () => {
    expect(getPageLocales('/appointments')).toEqual(['en-US']);
    expect(isPageAvailable('/appointments', 'en-US')).toBe(true);
    expect(isPageAvailable('/appointments', 'es-MX')).toBe(false);
  });

  it('matches the booking page with any case and a trailing slash, as the router does', () => {
    expect(getPageLocales('/appointments/')).toEqual(['en-US']);
    expect(isPageAvailable('/Appointments', 'es-MX')).toBe(false);
    expect(getPageLocales('/')).toEqual(LOCALES);
  });

  it.each([
    ['/services/itins', 'es-MX', '/services/itins'],
    ['/appointments', 'en-US', '/appointments'],
    ['/appointments', 'es-MX', '/contact'],
    // React Router matches these to the booking page too.
    ['/appointments/', 'es-MX', '/contact'],
    ['/Appointments', 'es-MX', '/contact'],
    ['/APPOINTMENTS//', 'es-MX', '/contact'],
  ] as const)('getPageInLocale(%s, %s) is %s', (path, locale, expected) => {
    expect(getPageInLocale(path, locale)).toBe(expected);
  });
});
