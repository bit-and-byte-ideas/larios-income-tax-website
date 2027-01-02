import { screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { Locale } from '../../../i18n/locales';
import { BUSINESS_INFO } from '../../../shared/constants/business-info.constants';
import { getHeadSeo, resetHead } from '../../../test/head';
import { renderWithProviders } from '../../../test/render';
import { TERMS } from '../terms.content';
import { TermsPage } from './TermsPage';

const SITE = 'https://www.lariosincometax.com';

const renderPage = (locale: Locale = 'en-US') =>
  renderWithProviders(<TermsPage />, {
    path: locale === 'es-MX' ? '/es/terms' : '/terms',
    locale,
  });

afterEach(resetHead);

describe('TermsPage', () => {
  it.each([
    ['en-US', 'Terms and Conditions', 'January 2, 2027'],
    ['es-MX', 'Términos y Condiciones', '2 de enero de 2027'],
  ] as const)('shows the title and effective date in %s', (locale, title, date) => {
    renderPage(locale);
    expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
    expect(screen.getByText(date)).toBeInTheDocument();
  });

  it('has the same sections, with the same number of items, in both languages', () => {
    const shape = (locale: Locale) =>
      TERMS[locale].sections.map(({ id, paragraphs, items, closing }) => ({
        id,
        paragraphs: paragraphs.length,
        items: items?.length,
        closing: closing?.length,
      }));
    expect(shape('es-MX')).toEqual(shape('en-US'));
  });

  // Advertising and disclosure rules: see docs/guides/compliance.md.
  it.each([
    ['en-US', 'We are not attorneys', 'is a loan', 'cannot promise the amount or the date'],
    ['es-MX', 'No somos abogados', 'es un préstamo', 'No podemos prometer el monto ni la fecha'],
  ] as const)('keeps the required disclosures in %s', (locale, attorneys, loan, refund) => {
    const { container } = renderPage(locale);
    expect(container.querySelector('#immigration')).toHaveTextContent(attorneys);
    expect(container.querySelector('#tax')).toHaveTextContent(loan);
    expect(container.querySelector('#tax')).toHaveTextContent(refund);
  });

  it.each([
    ['en-US', /guarantee|rapid refund|IRS-approved|notary|notario/i],
    ['es-MX', /garant[ií]|reembolso rápido|aprobad[ao]s? por el IRS|notari[oa]/i],
  ] as const)('has no guarantee, endorsement or "notario" claims in %s', (locale, banned) => {
    expect(JSON.stringify(TERMS[locale])).not.toMatch(banned);
  });

  it.each([
    ['en-US', 'created with artificial intelligence'],
    ['es-MX', 'se crearon con inteligencia artificial'],
  ] as const)('says the service images are AI-made (%s)', (locale, text) => {
    const { container } = renderPage(locale);
    expect(container.querySelector('#content')).toHaveTextContent(text);
  });

  it('gives the email of both offices', () => {
    const { container } = renderPage();
    for (const office of Object.values(BUSINESS_INFO.locations)) {
      expect(container.querySelector(`a[href="${office.contact.emailLink}"]`)).toBeInTheDocument();
    }
  });

  it('sets its SEO in each language', () => {
    renderPage();
    expect(getHeadSeo().canonical).toBe(`${SITE}/terms`);
    resetHead();
    renderPage('es-MX');
    const seo = getHeadSeo();
    expect(seo.title).toBe('Términos y Condiciones | Larios Income Tax e Inmigración');
    expect(seo.canonical).toBe(`${SITE}/es/terms`);
    expect(seo.alternates).toEqual([
      { hreflang: 'en-US', href: `${SITE}/terms` },
      { hreflang: 'es-MX', href: `${SITE}/es/terms` },
    ]);
    expect(seo.breadcrumbs).toEqual([
      { name: 'Inicio', url: `${SITE}/es/` },
      { name: 'Términos y Condiciones', url: `${SITE}/es/terms` },
    ]);
  });
});
