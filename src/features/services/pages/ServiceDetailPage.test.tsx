import { screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { Locale } from '../../../i18n/locales';
import { BUSINESS_SERVICES } from '../../../shared/constants/services.constants';
import { getHeadSeo, resetHead } from '../../../test/head';
import { renderWithProviders } from '../../../test/render';
import { ServiceDetailPage } from './ServiceDetailPage';

function renderService(id: string, locale: Locale = 'en-US') {
  const prefix = locale === 'es-MX' ? '/es' : '';
  return renderWithProviders(<ServiceDetailPage />, {
    path: `${prefix}/services/${id}`,
    routePath: `${prefix}/services/:id`,
    locale,
  });
}

describe('ServiceDetailPage', () => {
  describe('with valid service', () => {
    it('should create', () => {
      const { container } = renderService('tax-preparation');
      expect(container.querySelector('.service-detail-page')).toBeInTheDocument();
    });

    it('should display service title', () => {
      const { container } = renderService('tax-preparation');
      expect(container.querySelector('.service-title')?.textContent).toBe('Tax Preparation');
    });

    it('should display two info chips', () => {
      const { container } = renderService('tax-preparation');
      expect(container.querySelectorAll('.service-chip')).toHaveLength(2);
    });

    it('should display duration and consultation', () => {
      const { container } = renderService('tax-preparation');
      const chips = [...container.querySelectorAll('.service-chip')].map(el =>
        el.textContent?.trim(),
      );
      expect(chips).toEqual(['45 min', 'Free Consultation']);
    });

    it('should have Call Us For an Appointment link', () => {
      const { container } = renderService('tax-preparation');
      const button = container.querySelector('.book-now-button') as HTMLAnchorElement;
      expect(button.textContent?.trim()).toContain('Call Us For an Appointment');
      expect(button.href).toContain('tel:');
      expect(button).toHaveAccessibleName('Call Us For an Appointment');
    });

    it('should have a Book Online link to the booking page', () => {
      renderService('tax-preparation');
      const link = screen.getByRole('link', { name: 'Book Online' });
      expect(link).toHaveClass('book-online-button');
      expect(link).toHaveAttribute('href', '/appointments');
    });

    it('should show Book Online before the call button', () => {
      const { container } = renderService('tax-preparation');
      const actions = [...container.querySelectorAll('.service-actions > a')];
      expect(actions.map(action => action.className)).toEqual([
        'book-online-button',
        'book-now-button',
      ]);
    });

    it('should display service image', () => {
      const { container } = renderService('tax-preparation');
      const img = container.querySelector('.service-image-card img') as HTMLImageElement;
      expect(img).toBeTruthy();
      expect(img.src).toContain('tax-preparation.avif');
      expect(img.alt).toBe('A tax preparer reviews a return with a client.');
    });

    // AI image disclosure: see docs/guides/compliance.md.
    it.each([
      ['en-US', 'No real person is depicted'],
      ['es-MX', 'No muestran a ninguna persona real'],
    ] as const)('says the image is AI-made, next to the image (%s)', (locale, text) => {
      const { container } = renderService('tax-preparation', locale);
      expect(container.querySelector('.service-image-card .ai-image-notice')).toHaveTextContent(
        text,
      );
    });

    it('should display service description section', () => {
      const { container } = renderService('tax-preparation');
      const descriptionSection = container.querySelector('.service-description');
      expect(descriptionSection?.querySelector('h2')?.textContent?.trim()).toBe(
        'About This Service',
      );
      const description = descriptionSection?.querySelector('p')?.textContent?.trim() ?? '';
      expect(description.length).toBeGreaterThan(50);
    });
  });

  describe('with invalid service', () => {
    it('should display error message for invalid service', () => {
      const { container } = renderService('invalid-service');
      expect(container.querySelector('.error-message')?.textContent?.trim()).toBe(
        'Service not found',
      );
    });

    it('asks search engines not to index it', () => {
      renderService('invalid-service');
      expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
        'content',
        'noindex',
      );
    });

    it('should not render service details', () => {
      const { container } = renderService('invalid-service');
      expect(container.querySelector('.service-title')).not.toBeInTheDocument();
      expect(container.querySelector('.book-now-button')).not.toBeInTheDocument();
      expect(container.querySelector('.book-online-button')).not.toBeInTheDocument();
    });

    it('should display the Spanish error message in Spanish', () => {
      const { container } = renderService('invalid-service', 'es-MX');
      expect(container.querySelector('.error-message')?.textContent?.trim()).toBe(
        'Servicio no encontrado',
      );
    });
  });

  describe.each([
    ['immigration-services', 'Immigration Services', '45 min'],
    ['translations', 'Translations', '45 min'],
    ['e-file-rapid-refund', 'E-File & Refund Advance Loans', '45 min'],
    ['dual-citizenship', 'Dual Citizenship', '45 min'],
    ['itins', 'ITINs', '45 min'],
  ])('%s', (id, title, duration) => {
    it(`should load ${title} data`, () => {
      renderService(id);
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(title);
      expect(screen.getByText(duration, { selector: '.service-chip' })).toBeInTheDocument();
    });
  });

  it('describes the image in Spanish on the Spanish page', () => {
    const { container } = renderService('dual-citizenship', 'es-MX');
    const img = container.querySelector('.service-image-card img') as HTMLImageElement;
    expect(img.src).toContain('dual-citizenship.avif');
    expect(img.alt).toBe('Las banderas de Estados Unidos y México están juntas sobre un escritorio.');
  });

  it('should display Spanish content in Spanish', () => {
    const { container } = renderService('translations', 'es-MX');
    expect(container.querySelector('.service-title')?.textContent).toBe('Traducciones');
    expect(container.querySelector('.service-description h2')?.textContent).toBe(
      'Acerca de Este Servicio',
    );
    expect([...container.querySelectorAll('.service-chip')].map(c => c.textContent)).toEqual([
      '45 min',
      'Consulta Gratuita',
    ]);
  });

  it('should link to the Spanish booking page, above the call button, in Spanish', () => {
    const { container } = renderService('translations', 'es-MX');
    const actions = [...container.querySelectorAll('.service-actions a')];
    expect(actions.map(link => link.textContent)).toEqual([
      'Reservar en Línea',
      'Llámenos Para una Cita',
    ]);
    expect(actions[0]).toHaveAttribute('href', '/es/appointments');
  });

  describe('immigration disclosure', () => {
    it.each(BUSINESS_SERVICES.map(({ id, immigration = false }) => [id, immigration] as const))(
      '%s: shown is %s, in both languages',
      (id, immigration) => {
        const english = renderService(id);
        const englishText = english.container.querySelector('.immigration-disclosure')?.textContent;
        english.unmount();
        const spanish = renderService(id, 'es-MX');
        const spanishText = spanish.container.querySelector('.immigration-disclosure')?.textContent;

        if (immigration) {
          expect(englishText).toContain('We are not attorneys.');
          expect(spanishText).toContain('No somos abogados.');
        } else {
          expect(englishText).toBeUndefined();
          expect(spanishText).toBeUndefined();
        }
      },
    );
  });

  describe('SEO', () => {
    const SITE = 'https://www.lariosincometax.com';

    afterEach(resetHead);

    it('sets English metadata, canonical and breadcrumbs', () => {
      renderService('itins');
      const seo = getHeadSeo();
      expect(seo.title).toBe('ITIN Application Services in San Diego | Larios Income Tax');
      expect(seo.canonical).toBe(`${SITE}/services/itins`);
      expect(seo.ogUrl).toBe(`${SITE}/services/itins`);
      expect(seo.ogLocale).toBe('en_US');
      expect(seo.alternates).toEqual([
        { hreflang: 'en-US', href: `${SITE}/services/itins` },
        { hreflang: 'es-MX', href: `${SITE}/es/services/itins` },
      ]);
      expect(seo.breadcrumbs).toEqual([
        { name: 'Home', url: `${SITE}/` },
        { name: 'Services', url: `${SITE}/services` },
        { name: 'ITINs', url: `${SITE}/services/itins` },
      ]);
    });

    it('sets Spanish metadata, a self-referencing canonical and Spanish breadcrumbs', () => {
      renderService('translations', 'es-MX');
      const seo = getHeadSeo();
      expect(seo.title).toBe('Traducciones Certificadas en San Diego y Tijuana | Larios');
      expect(seo.description).toContain('Traducciones certificadas');
      expect(seo.keywords).toContain('traducciones certificadas');
      expect(seo.canonical).toBe(`${SITE}/es/services/translations`);
      expect(seo.ogUrl).toBe(`${SITE}/es/services/translations`);
      expect(seo.ogLocale).toBe('es_MX');
      expect(seo.alternates).toEqual([
        { hreflang: 'en-US', href: `${SITE}/services/translations` },
        { hreflang: 'es-MX', href: `${SITE}/es/services/translations` },
      ]);
      expect(seo.breadcrumbs).toEqual([
        { name: 'Inicio', url: `${SITE}/es/` },
        { name: 'Servicios', url: `${SITE}/es/services` },
        { name: 'Traducciones', url: `${SITE}/es/services/translations` },
      ]);
    });

    it.each(BUSINESS_SERVICES.map(service => service.id))(
      '%s has its own title and description in each language',
      id => {
        renderService(id);
        const english = getHeadSeo();
        resetHead();
        renderService(id, 'es-MX');
        const spanish = getHeadSeo();

        expect(spanish.title).not.toBe(english.title);
        expect(spanish.description).not.toBe(english.description);
        expect(spanish.description?.length).toBeGreaterThan(50);
        expect(spanish.canonical).toBe(`${SITE}/es/services/${id}`);
        expect(spanish.ogLocale).toBe('es_MX');
      },
    );

    it('sets no metadata for an unknown service', () => {
      renderService('invalid-service', 'es-MX');
      expect(getHeadSeo().canonical).toBeNull();
    });
  });
});
