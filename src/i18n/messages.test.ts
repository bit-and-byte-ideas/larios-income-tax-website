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

  // Advertising rules: see docs/guides/compliance.md.
  it.each([
    ['English', en, /maximum refund|refund guarantee|rapid refund|IRS-approved|approval chances|notary/i],
    ['Spanish', es, /reembolso máximo|reembolsos máximos|garant[ií]|reembolso rápido|aprobad[ao]s? por el IRS|notari[oa]/i],
  ])('has no guarantee, endorsement or "notario" claims in %s', (_language, catalog, banned) => {
    const allowed = /ningún preparador puede garantizar/;
    for (const [key, value] of Object.entries(catalog)) {
      expect(value.replace(allowed, ''), key).not.toMatch(banned);
    }
  });

  it('translates by locale', () => {
    expect(translate('en-US', 'nav.contact')).toBe('Contact');
    expect(translate('es-MX', 'nav.contact')).toBe('Contacto');
  });
});
