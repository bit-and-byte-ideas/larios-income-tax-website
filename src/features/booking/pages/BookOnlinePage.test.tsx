import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { BOOKING_URL } from '../../../shared/constants/booking.constants';
import { getHeadSeo, resetHead } from '../../../test/head';
import { renderWithProviders } from '../../../test/render';
import { BookOnlinePage } from './BookOnlinePage';

const SITE = 'https://lariosincometax.com';

function renderPage() {
  return renderWithProviders(<BookOnlinePage />, { path: '/appointments' });
}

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
      expect(frame).toHaveAttribute('src', BOOKING_URL);
    });

    it('links to the booking page in a new tab as a fallback', () => {
      renderPage();
      const link = screen.getByRole('link', { name: 'Schedule online (opens in a new tab)' });
      expect(link).toHaveTextContent('Schedule online');
      expect(link).toHaveAttribute('href', BOOKING_URL);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
    });
  });

  describe('SEO', () => {
    it('sets English metadata, canonical, an English-only hreflang and breadcrumbs', () => {
      renderPage();
      const seo = getHeadSeo();
      expect(seo.title).toBe(
        'Book an Appointment Online | Larios Income Tax & Immigration San Diego',
      );
      expect(seo.description?.length).toBeGreaterThan(50);
      expect(seo.canonical).toBe(`${SITE}/appointments`);
      expect(seo.ogUrl).toBe(`${SITE}/appointments`);
      expect(seo.ogLocale).toBe('en_US');
      // English only: no Spanish alternate, because there is no Spanish booking page.
      expect(seo.alternates).toEqual([{ hreflang: 'en-US', href: `${SITE}/appointments` }]);
      expect(seo.breadcrumbs).toEqual([
        { name: 'Home', url: `${SITE}/` },
        { name: 'Book Online', url: `${SITE}/appointments` },
      ]);
    });
  });
});
