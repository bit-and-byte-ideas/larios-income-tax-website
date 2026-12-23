import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { BUSINESS_INFO } from '../../../shared/constants/business-info.constants';
import { getHeadSeo, resetHead } from '../../../test/head';
import { renderWithProviders } from '../../../test/render';
import { getLocationData, getSafeMapSrc } from '../location-data';
import { ContactPage } from './ContactPage';

const digits = (phone: string) => phone.replace(/[^0-9+]/g, '');

describe('ContactPage', () => {
  describe('United States location', () => {
    const renderPage = () => renderWithProviders(<ContactPage />, { path: '/contact' });

    it('should create', () => {
      const { container } = renderPage();
      expect(container.querySelector('.contact-page')).toBeInTheDocument();
    });

    it('should load United States location data', () => {
      expect(getLocationData('en-US').country).toBe('United States');
    });

    it('should display US address', () => {
      expect(getLocationData('en-US').address).toBe(BUSINESS_INFO.locations.us.address.formatted);
      const { container } = renderPage();
      expect(container.querySelector('.info-item')?.textContent).toBe(
        BUSINESS_INFO.locations.us.address.formatted,
      );
    });

    it('should display contact heading', () => {
      const { container } = renderPage();
      expect(container.querySelector('.contact-heading')?.textContent).toBe('CONTACT US');
    });

    it('should display subheading text', () => {
      const { container } = renderPage();
      expect(container.querySelector('.contact-subheading')?.textContent).toBe(
        'Contact us to see how our expertise and personalized services can save you time, money, and frustration.',
      );
    });

    it('should display professionals image', () => {
      const { container } = renderPage();
      const img = container.querySelector('.contact-image') as HTMLImageElement;
      expect(img.src).toContain('professionals.avif');
    });

    it('should have call button with correct text', () => {
      const { container } = renderPage();
      expect(container.querySelector('.call-button')?.textContent).toContain(
        'Call Us for an Appointment',
      );
    });

    it('should have call button with correct phone link', () => {
      const { container } = renderPage();
      const callButton = container.querySelector('.call-button') as HTMLAnchorElement;
      expect(callButton.href).toContain('tel:' + digits(BUSINESS_INFO.locations.us.contact.phone));
    });

    it('should display contact information', () => {
      const { container } = renderPage();
      expect(container.querySelectorAll('.info-item').length).toBeGreaterThan(0);
    });

    it('loads the Google Maps iframe only after the visitor asks for it', async () => {
      const { container } = renderPage();
      expect(container.querySelector('iframe')).not.toBeInTheDocument();
      expect(container.querySelector('.office-map')).toHaveTextContent('provided by Google');

      await userEvent.click(screen.getByRole('button', { name: 'Show map' }));
      const iframe = container.querySelector('.office-map iframe');
      expect(iframe).toHaveAttribute('src', BUSINESS_INFO.locations.us.mapEmbed);
      expect(iframe).toHaveAttribute('title');
    });

    it('links to the address in Google Maps without loading the embed', () => {
      renderPage();
      expect(screen.getByRole('link', { name: /Open in Google Maps/ })).toHaveAttribute(
        'href',
        expect.stringContaining('query=3317%20El%20Cajon%20Blvd'),
      );
    });

    it('shows the short privacy notice with a link to the policy', () => {
      const { container } = renderPage();
      expect(container.querySelector('.privacy-notice')).toHaveTextContent('Social Security');
      expect(screen.getByRole('link', { name: 'Read our Privacy Policy' })).toHaveAttribute(
        'href',
        '/privacy',
      );
    });

    it('should have correct email and phone links', () => {
      const us = BUSINESS_INFO.locations.us.contact;
      const { container } = renderPage();
      expect(container.querySelector(`.info-item a[href="mailto:${us.email}"]`)).toBeTruthy();
      expect(
        container.querySelector(`.info-item a[href="tel:${digits(us.phoneFormatted)}"]`),
      ).toHaveTextContent(us.phoneFormatted);
    });
  });

  describe('Mexico location', () => {
    const renderPage = () =>
      renderWithProviders(<ContactPage />, { path: '/es/contact', locale: 'es-MX' });

    it('should load Mexico location data', () => {
      expect(getLocationData('es-MX').country).toBe('Mexico');
    });

    it('should display Mexico address', () => {
      const { container } = renderPage();
      expect(container.querySelector('.info-item')?.textContent).toBe(
        BUSINESS_INFO.locations.mexico.address.formatted,
      );
    });

    it('should display Spanish heading', () => {
      const { container } = renderPage();
      expect(container.querySelector('.contact-heading')?.textContent).toBe('CONTÁCTENOS');
    });

    it('should display Spanish subheading text', () => {
      const { container } = renderPage();
      expect(container.querySelector('.contact-subheading')?.textContent).toBe(
        'Contáctenos para ver cómo nuestra experiencia y servicios personalizados pueden ahorrarle tiempo, dinero y frustraciones.',
      );
    });

    it('shows the privacy notice and map prompt in Spanish', () => {
      const { container } = renderPage();
      expect(container.querySelector('.privacy-notice')).toHaveTextContent('Seguro Social');
      expect(screen.getByRole('link', { name: 'Lea nuestro Aviso de Privacidad' })).toHaveAttribute(
        'href',
        '/es/privacy',
      );
      expect(screen.getByRole('button', { name: 'Mostrar mapa' })).toBeInTheDocument();
    });

    it('should have Spanish call button', () => {
      const { container } = renderPage();
      expect(container.querySelector('.call-button')?.textContent).toContain(
        'Llámenos para una Cita',
      );
    });

    it('should have call button with correct phone link for Mexico', () => {
      const { container } = renderPage();
      const callButton = container.querySelector('.call-button') as HTMLAnchorElement;
      expect(callButton.href).toContain(
        'tel:' + digits(BUSINESS_INFO.locations.mexico.contact.phone),
      );
    });
  });

  describe('SEO', () => {
    const SITE = 'https://lariosincometax.com';
    const ALTERNATES = [
      { hreflang: 'en-US', href: `${SITE}/contact` },
      { hreflang: 'es-MX', href: `${SITE}/es/contact` },
    ];

    afterEach(resetHead);

    it('sets English metadata, canonical and breadcrumbs', () => {
      renderWithProviders(<ContactPage />, { path: '/contact' });
      const seo = getHeadSeo();
      expect(seo.title).toBe('Contact Us San Diego | Larios Income Tax & Immigration Office');
      expect(seo.canonical).toBe(`${SITE}/contact`);
      expect(seo.ogLocale).toBe('en_US');
      expect(seo.alternates).toEqual(ALTERNATES);
      expect(seo.breadcrumbs).toEqual([
        { name: 'Home', url: `${SITE}/` },
        { name: 'Contact', url: `${SITE}/contact` },
      ]);
    });

    it('sets Spanish metadata, a self-referencing canonical and Spanish breadcrumbs', () => {
      renderWithProviders(<ContactPage />, { path: '/es/contact', locale: 'es-MX' });
      const seo = getHeadSeo();
      expect(seo.title).toBe('Contáctenos Tijuana | Oficina Larios Income Tax e Inmigración');
      expect(seo.canonical).toBe(`${SITE}/es/contact`);
      expect(seo.ogUrl).toBe(`${SITE}/es/contact`);
      expect(seo.ogLocale).toBe('es_MX');
      expect(seo.alternates).toEqual(ALTERNATES);
      expect(seo.breadcrumbs).toEqual([
        { name: 'Inicio', url: `${SITE}/es/` },
        { name: 'Contacto', url: `${SITE}/es/contact` },
      ]);
    });
  });

  describe('getSafeMapSrc', () => {
    it('allows Google Maps embeds', () => {
      const url = BUSINESS_INFO.locations.us.mapEmbed;
      expect(getSafeMapSrc(url)).toBe(url);
    });

    it.each(['https://evil.example/maps', 'javascript:alert(1)', 'not a url'])(
      'blocks %s',
      url => {
        expect(getSafeMapSrc(url)).toBe('about:blank');
      },
    );
  });
});
