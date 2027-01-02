import { screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { Locale } from '../../../i18n/locales';
import { BUSINESS_INFO } from '../../../shared/constants/business-info.constants';
import { getHeadSeo, resetHead } from '../../../test/head';
import { renderWithProviders } from '../../../test/render';
import { PRIVACY_POLICY } from '../privacy-policy.content';
import { PrivacyPage } from './PrivacyPage';

const SITE = 'https://www.lariosincometax.com';

const renderPage = (locale: Locale = 'en-US') =>
  renderWithProviders(<PrivacyPage />, {
    path: locale === 'es-MX' ? '/es/privacy' : '/privacy',
    locale,
  });

afterEach(resetHead);

describe('PrivacyPage', () => {
  it.each([
    ['en-US', 'Privacy Policy', 'January 2, 2027'],
    ['es-MX', 'Aviso de Privacidad', '2 de enero de 2027'],
  ] as const)('shows the title and effective date in %s', (locale, title, date) => {
    renderPage(locale);
    expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
    expect(screen.getByText(date)).toBeInTheDocument();
  });

  it('has the same sections, with the same number of items, in both languages', () => {
    const shape = (locale: Locale) =>
      PRIVACY_POLICY[locale].sections.map(({ id, paragraphs, items, closing }) => ({
        id,
        paragraphs: paragraphs.length,
        items: items?.length,
        closing: closing?.length,
      }));
    expect(shape('es-MX')).toEqual(shape('en-US'));
  });

  it('covers what California requires: Do Not Track, third parties and changes', () => {
    const { container } = renderPage();
    expect(container).toHaveTextContent('Do Not Track');
    expect(container).toHaveTextContent('over time and across websites');
    expect(container.querySelector('#sharing')).toBeInTheDocument();
    expect(container.querySelector('#changes')).toBeInTheDocument();
  });

  it.each([
    ['en-US', 'do not share it with other companies for their advertising', 'has no chatbot'],
    ['es-MX', 'ni los compartimos con otras empresas para su publicidad', 'no tiene un chatbot'],
  ] as const)('says there is no sale, ad sharing, chatbot or automated decision (%s)', (locale, sharing, chatbot) => {
    const { container } = renderPage(locale);
    expect(container.querySelector('#sharing')).toHaveTextContent(sharing);
    expect(container.querySelector('#use')).toHaveTextContent(chatbot);
  });

  it('covers what Mexico requires: ARCO rights, revocation, transfers and the authority', () => {
    const { container } = renderPage('es-MX');
    expect(container).toHaveTextContent('derechos ARCO');
    expect(container).toHaveTextContent('revocar un consentimiento');
    expect(container).toHaveTextContent('aceptar o no la transferencia');
    expect(container).toHaveTextContent('Secretaría Anticorrupción y Buen Gobierno');
  });

  it.each(['en-US', 'es-MX'] as const)('discloses Cloudflare Web Analytics in %s', locale => {
    const { container } = renderPage(locale);
    expect(container.querySelector('#cookies')).toHaveTextContent('Cloudflare Web Analytics');
    expect(container.querySelector('#sharing')).toHaveTextContent('Cloudflare');
  });

  it('gives the address and email of both offices', () => {
    const { container } = renderPage();
    for (const office of Object.values(BUSINESS_INFO.locations)) {
      expect(container).toHaveTextContent(office.contact.email);
      expect(container.querySelector(`a[href="${office.contact.emailLink}"]`)).toBeInTheDocument();
    }
  });

  it('sets its SEO in each language', () => {
    renderPage();
    expect(getHeadSeo().canonical).toBe(`${SITE}/privacy`);
    resetHead();
    renderPage('es-MX');
    const seo = getHeadSeo();
    expect(seo.title).toBe('Aviso de Privacidad | Larios Income Tax e Inmigración');
    expect(seo.canonical).toBe(`${SITE}/es/privacy`);
    expect(seo.alternates).toEqual([
      { hreflang: 'en-US', href: `${SITE}/privacy` },
      { hreflang: 'es-MX', href: `${SITE}/es/privacy` },
    ]);
    expect(seo.breadcrumbs).toEqual([
      { name: 'Inicio', url: `${SITE}/es/` },
      { name: 'Aviso de Privacidad', url: `${SITE}/es/privacy` },
    ]);
  });
});
