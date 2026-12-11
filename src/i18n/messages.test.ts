import { describe, expect, it } from 'vitest';
import { en } from './messages.en';
import { es } from './messages.es';
import { translate } from './translate';

describe('message catalogs', () => {
  it('has a Spanish translation for every English message', () => {
    expect(Object.keys(es).sort()).toEqual(Object.keys(en).sort());
  });

  it('has no empty messages', () => {
    for (const catalog of [en, es]) {
      for (const [key, value] of Object.entries(catalog)) {
        expect(value.trim(), key).not.toBe('');
      }
    }
  });

  it('translates by locale', () => {
    expect(translate('en-US', 'nav.contact')).toBe('Contact');
    expect(translate('es-MX', 'nav.contact')).toBe('Contacto');
  });
});
