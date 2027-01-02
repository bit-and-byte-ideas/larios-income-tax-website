import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BUSINESS_INFO, getCopyright } from '../../constants/business-info.constants';
import { renderWithProviders } from '../../../test/render';
import { Footer } from './Footer';

describe('Footer', () => {
  it('shows both offices with email and phone links', () => {
    const { container } = renderWithProviders(<Footer />);
    const { us, mexico } = BUSINESS_INFO.locations;
    expect(container.querySelector(`a[href="${us.contact.emailLink}"]`)).toBeInTheDocument();
    expect(container.querySelector(`a[href="${us.contact.phoneLink}"]`)).toBeInTheDocument();
    expect(container.querySelector(`a[href="${mexico.contact.emailLink}"]`)).toBeInTheDocument();
    expect(container.textContent).toContain(us.address.street);
    expect(container.textContent).toContain(mexico.address.city);
  });

  it('dials the Tijuana landline with Mexico\'s country code', () => {
    renderWithProviders(<Footer />);
    expect(screen.getByRole('link', { name: '(664) 623-1817' })).toHaveAttribute(
      'href',
      'tel:+526646231817',
    );
  });

  it('links the WhatsApp number to a chat', () => {
    renderWithProviders(<Footer />);
    expect(screen.getByRole('link', { name: '(619) 949-8007' })).toHaveAttribute(
      'href',
      'https://wa.me/16199498007',
    );
  });

  it('shows the copyright with the current year', () => {
    const { container } = renderWithProviders(<Footer />);
    expect(container.querySelector('.footer-bottom')?.textContent).toContain(getCopyright());
  });

  it.each([
    ['en-US', '/', 'Privacy Policy', '/privacy', 'We are not attorneys.'],
    ['es-MX', '/es/', 'Aviso de Privacidad', '/es/privacy', 'No somos abogados.'],
  ] as const)('links to the privacy policy and shows the disclosure (%s)', (locale, path, name, href, text) => {
    const { container } = renderWithProviders(<Footer />, { path, locale });
    expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
    expect(container.querySelector('.footer-disclosure')).toHaveTextContent(text);
  });

  it.each([
    ['en-US', '/', 'Terms and Conditions', '/terms'],
    ['es-MX', '/es/', 'Términos y Condiciones', '/es/terms'],
  ] as const)('links to the terms and conditions (%s)', (locale, path, name, href) => {
    renderWithProviders(<Footer />, { path, locale });
    expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
  });

  it('translates the office headings in Spanish', () => {
    const { container } = renderWithProviders(<Footer />, { path: '/es/', locale: 'es-MX' });
    const headings = [...container.querySelectorAll('.footer-location-title')].map(
      h => h.textContent,
    );
    expect(headings).toEqual(['Estados Unidos', 'México']);
  });
});
