import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import type { Locale } from '../../../i18n/locales';
import { BOOKING_URLS } from '../../../shared/constants/booking.constants';
import { getHeadSeo, resetHead } from '../../../test/head';
import { renderWithProviders } from '../../../test/render';
import { BookOnlinePage } from './BookOnlinePage';

const SITE = 'https://www.lariosincometax.com';

const renderPage = (locale: Locale = 'en-US') =>
  renderWithProviders(<BookOnlinePage />, {
    path: locale === 'es-MX' ? '/es/appointments' : '/appointments',
    locale,
  });

describe('BookOnlinePage', () => {
  afterEach(resetHead);

  describe('in English', () => {
    it('shows the heading and says where appointments are held', () => {
      renderPage();
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Book Online');
      expect(screen.getByText(/San Diego office/)).toBeInTheDocument();
    });

    it('loads the Microsoft Bookings calendar only when the visitor asks for it', async () => {
      const user = userEvent.setup();
      const { container } = renderPage();
      expect(container.querySelector('iframe')).not.toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: 'Show booking calendar' }));
      const frame = screen.getByTitle('Online booking calendar for our San Diego office');
      expect(frame).toHaveAttribute('src', BOOKING_URLS['en-US']);
    });

    it('links to the booking page in a new tab as a fallback', () => {
      renderPage();
      const link = screen.getByRole('link', { name: 'Schedule online (opens in a new tab)' });
      expect(link).toHaveTextContent('Schedule online');
      expect(link).toHaveAttribute('href', BOOKING_URLS['en-US']);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
    });
  });

  describe('in Spanish', () => {
    it('shows the heading and says appointments are at the Tijuana office', () => {
      const { container } = renderPage('es-MX');
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Reservar en Línea');
      expect(screen.getByText(/oficina de Tijuana/)).toBeInTheDocument();
      expect(container).not.toHaveTextContent('San Diego');
    });

    it("links to the Tijuana office's booking page in a new tab", () => {
      renderPage('es-MX');
      const link = screen.getByRole('link', {
        name: 'Agendar en línea (se abre en una pestaña nueva)',
      });
      expect(link).toHaveAttribute('href', BOOKING_URLS['es-MX']);
      expect(link).toHaveAttribute('target', '_blank');
    });
  });

  describe('SEO', () => {
    const alternates = [
      { hreflang: 'en-US', href: `${SITE}/appointments` },
      { hreflang: 'es-MX', href: `${SITE}/es/appointments` },
    ];

    it('sets English metadata, canonical, hreflang alternates and breadcrumbs', () => {
      renderPage();
      const seo = getHeadSeo();
      expect(seo.title).toBe('Book an Appointment Online | Larios Income Tax San Diego');
      expect(seo.description?.length).toBeGreaterThan(50);
      expect(seo.canonical).toBe(`${SITE}/appointments`);
      expect(seo.ogUrl).toBe(`${SITE}/appointments`);
      expect(seo.ogLocale).toBe('en_US');
      expect(seo.alternates).toEqual(alternates);
      expect(seo.breadcrumbs).toEqual([
        { name: 'Home', url: `${SITE}/` },
        { name: 'Book Online', url: `${SITE}/appointments` },
      ]);
    });

    it('sets Spanish metadata, canonical, hreflang alternates and breadcrumbs', () => {
      renderPage('es-MX');
      const seo = getHeadSeo();
      expect(seo.title).toBe('Agende su Cita en Línea | Larios Income Tax Tijuana');
      expect(seo.description).toContain('oficina de Tijuana');
      expect(seo.canonical).toBe(`${SITE}/es/appointments`);
      expect(seo.ogUrl).toBe(`${SITE}/es/appointments`);
      expect(seo.ogLocale).toBe('es_MX');
      expect(seo.alternates).toEqual(alternates);
      expect(seo.breadcrumbs).toEqual([
        { name: 'Inicio', url: `${SITE}/es/` },
        { name: 'Reservar en Línea', url: `${SITE}/es/appointments` },
      ]);
    });
  });
});
