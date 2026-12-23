import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { BOOKING_URL } from '../../../shared/constants/booking.constants';
import { renderWithProviders } from '../../../test/render';
import { BookingCalendar } from './BookingCalendar';

function renderCalendar() {
  return renderWithProviders(<BookingCalendar />, { path: '/appointments' });
}

describe('BookingCalendar', () => {
  it('does not load Microsoft Bookings until the visitor asks for it', () => {
    const { container } = renderCalendar();
    expect(container.querySelector('iframe')).not.toBeInTheDocument();
    expect(screen.getByText(/provided by Microsoft Bookings/)).toHaveTextContent(
      'Microsoft receives your IP address and may use cookies',
    );
    expect(screen.getByRole('button', { name: 'Show booking calendar' })).toBeInTheDocument();
  });

  it('shows the calendar after the visitor selects the button', async () => {
    const user = userEvent.setup();
    renderCalendar();
    await user.click(screen.getByRole('button', { name: 'Show booking calendar' }));

    const frame = screen.getByTitle('Online booking calendar for our San Diego office');
    expect(frame.tagName).toBe('IFRAME');
    expect(frame).toHaveAttribute('src', BOOKING_URL);
    // The calendar is the page content: it is not lazy-loaded.
    expect(frame).not.toHaveAttribute('loading', 'lazy');
    expect(screen.queryByRole('button', { name: 'Show booking calendar' })).not.toBeInTheDocument();
  });

  it('moves focus to the calendar, because the button it replaces is gone', async () => {
    const user = userEvent.setup();
    renderCalendar();
    await user.click(screen.getByRole('button', { name: 'Show booking calendar' }));
    expect(screen.getByTitle(/booking calendar/)).toHaveFocus();
  });

  it('shows the notice in Spanish too', () => {
    renderWithProviders(<BookingCalendar />, { path: '/es/', locale: 'es-MX' });
    expect(screen.getByText(/lo proporciona Microsoft Bookings/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Mostrar calendario de citas' })).toBeInTheDocument();
  });
});
