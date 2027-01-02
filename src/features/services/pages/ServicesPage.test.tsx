import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router';
import { afterEach, describe, expect, it } from 'vitest';
import { getAllServices } from '../../../shared/constants/services.constants';
import { getHeadSeo, resetHead } from '../../../test/head';
import { renderWithProviders } from '../../../test/render';
import { ServicesPage } from './ServicesPage';

describe('ServicesPage', () => {
  it('should create', () => {
    const { container } = renderWithProviders(<ServicesPage />);
    expect(container.querySelector('.services-page')).toBeInTheDocument();
  });

  it('should have nine services', () => {
    expect(getAllServices()).toHaveLength(9);
  });

  it('should render nine service cards', () => {
    const { container } = renderWithProviders(<ServicesPage />);
    expect(container.querySelectorAll('.service-card')).toHaveLength(9);
  });

  // AI image disclosure: see docs/guides/compliance.md.
  it.each([
    ['en-US', '/services', 'No real person is depicted'],
    ['es-MX', '/es/services', 'No muestran a ninguna persona real'],
  ] as const)('says the service images are AI-made (%s)', (locale, path, text) => {
    const { container } = renderWithProviders(<ServicesPage />, { path, locale });
    expect(container.querySelector('.ai-image-notice')).toHaveTextContent(text);
  });

  it('should display correct service titles', () => {
    const { container } = renderWithProviders(<ServicesPage />);
    const titles = [...container.querySelectorAll('.service-content h2')].map(el =>
      el.textContent?.trim(),
    );
    expect(titles).toContain('TAX PREPARATION');
    expect(titles).toContain('IMMIGRATION SERVICES');
    expect(titles).toContain('TRANSLATIONS');
    expect(titles).toContain('E-FILE & REFUND ADVANCE LOANS');
    expect(titles).toContain('DUAL CITIZENSHIP');
  });

  it('should display brief descriptions for all services', () => {
    const { container } = renderWithProviders(<ServicesPage />);
    const descriptions = container.querySelectorAll('.service-brief-description');
    expect(descriptions).toHaveLength(9);
    const firstDescription = descriptions[0].textContent?.trim();
    expect(firstDescription).toBeTruthy();
    expect(firstDescription?.length).toBeGreaterThan(20);
  });

  it('should have service images', () => {
    const { container } = renderWithProviders(<ServicesPage />);
    const images = container.querySelectorAll<HTMLImageElement>('.service-image img');
    expect(images).toHaveLength(9);
    getAllServices().forEach((service, index) => {
      expect(images[index]).toHaveAttribute('src', service.image);
      expect(images[index].style.objectPosition).toBe(service.imagePosition);
    });
  });

  it('should have service cards that are links to each detail page', () => {
    const { container } = renderWithProviders(<ServicesPage />);
    const hrefs = [...container.querySelectorAll('.service-card')].map(card =>
      card.getAttribute('href'),
    );
    expect(hrefs).toEqual(getAllServices().map(service => `/services/${service.id}`));
  });

  it('names each card by its visible text', () => {
    const { container } = renderWithProviders(<ServicesPage />);
    const card = container.querySelector('.service-card');
    expect(card).not.toHaveAttribute('aria-label');
    expect(card).toHaveAccessibleName(/^TAX PREPARATION /);
  });

  it('should navigate to service detail page when card is clicked', async () => {
    renderWithProviders(
      <Routes>
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:id" element={<p>detail page</p>} />
      </Routes>,
      { path: '/services' },
    );
    await userEvent.click(screen.getByRole('link', { name: /^TAX PREPARATION/ }));
    expect(screen.getByText('detail page')).toBeInTheDocument();
  });

  it('should link to the correct service from each card', () => {
    renderWithProviders(<ServicesPage />);
    expect(
      screen.getByRole('link', { name: /^IMMIGRATION SERVICES/ }),
    ).toHaveAttribute('href', '/services/immigration-services');
    expect(screen.getByRole('link', { name: /^TRANSLATIONS/ })).toHaveAttribute(
      'href',
      '/services/translations',
    );
  });

  it('shows Spanish titles and Spanish links in Spanish', () => {
    renderWithProviders(<ServicesPage />, { path: '/es/services', locale: 'es-MX' });
    expect(
      screen.getByRole('link', { name: /^PREPARACIÓN DE IMPUESTOS/ }),
    ).toHaveAttribute('href', '/es/services/tax-preparation');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Nuestros Servicios');
  });

  describe('SEO', () => {
    const SITE = 'https://www.lariosincometax.com';
    const ALTERNATES = [
      { hreflang: 'en-US', href: `${SITE}/services` },
      { hreflang: 'es-MX', href: `${SITE}/es/services` },
    ];

    afterEach(resetHead);

    it('sets English metadata, canonical and breadcrumbs', () => {
      renderWithProviders(<ServicesPage />, { path: '/services' });
      const seo = getHeadSeo();
      expect(seo.title).toBe('Tax, Immigration & Translation Services | Larios Income Tax');
      expect(seo.keywords).not.toContain('attorney');
      expect(seo.canonical).toBe(`${SITE}/services`);
      expect(seo.ogUrl).toBe(`${SITE}/services`);
      expect(seo.ogLocale).toBe('en_US');
      expect(seo.alternates).toEqual(ALTERNATES);
      expect(seo.breadcrumbs).toEqual([
        { name: 'Home', url: `${SITE}/` },
        { name: 'Services', url: `${SITE}/services` },
      ]);
    });

    it('sets Spanish metadata, a self-referencing canonical and Spanish breadcrumbs', () => {
      renderWithProviders(<ServicesPage />, { path: '/es/services', locale: 'es-MX' });
      const seo = getHeadSeo();
      expect(seo.title).toBe('Impuestos, Inmigración y Traducciones | Larios Income Tax');
      expect(seo.description).toContain('traducciones certificadas');
      expect(seo.keywords).toContain('servicios de inmigración');
      expect(seo.canonical).toBe(`${SITE}/es/services`);
      expect(seo.ogUrl).toBe(`${SITE}/es/services`);
      expect(seo.ogLocale).toBe('es_MX');
      expect(seo.alternates).toEqual(ALTERNATES);
      expect(seo.breadcrumbs).toEqual([
        { name: 'Inicio', url: `${SITE}/es/` },
        { name: 'Servicios', url: `${SITE}/es/services` },
      ]);
    });
  });
});
