import { describe, expect, it } from 'vitest';
import { getLocaleFromPath, isSpanishPath, localizePath, stripLocalePrefix } from './locales';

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
