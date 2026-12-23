import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BUSINESS_INFO } from '../../constants/business-info.constants';
import { renderWithProviders } from '../../../test/render';
import { Header } from './Header';

describe('Header', () => {
  it('should create', () => {
    const { container } = renderWithProviders(<Header />);
    expect(container.querySelector('header.site-header')).toBeInTheDocument();
  });

  it('should render Facebook link with correct URL', () => {
    renderWithProviders(<Header />);
    const facebookLink = screen.getByRole('link', { name: 'Facebook' });
    expect(facebookLink).toHaveAttribute('href', BUSINESS_INFO.socialMedia.facebook);
    expect(facebookLink).toHaveAttribute('target', '_blank');
    expect(facebookLink).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });

  it('should render Instagram link with correct URL', () => {
    renderWithProviders(<Header />);
    const instagramLink = screen.getByRole('link', { name: 'Instagram' });
    expect(instagramLink).toHaveAttribute('href', BUSINESS_INFO.socialMedia.instagram);
  });

  it('should have navigation links', () => {
    const { container } = renderWithProviders(<Header />);
    const navLinks = container.querySelectorAll('nav.main-nav a.nav-button');
    expect([...navLinks].map(link => link.textContent)).toEqual([
      'Home',
      'Services',
      'Book Online',
      'Contact',
    ]);
    expect([...navLinks].map(link => link.getAttribute('href'))).toEqual([
      '/',
      '/services',
      '/appointments',
      '/contact',
    ]);
  });

  it('has no booking link in Spanish, because booking is for the San Diego office', () => {
    const { container } = renderWithProviders(<Header />, { path: '/es/', locale: 'es-MX' });
    const navLinks = container.querySelectorAll('nav.main-nav a.nav-button');
    expect([...navLinks].map(link => link.textContent)).toEqual([
      'Inicio',
      'Servicios',
      'Contacto',
    ]);
    expect(container.querySelector('a[href*="appointments"]')).not.toBeInTheDocument();
  });

  it('marks Book Online as active on the booking page', () => {
    renderWithProviders(<Header />, { path: '/appointments' });
    expect(screen.getByRole('link', { name: 'Book Online' })).toHaveClass('active-link');
    expect(screen.getByRole('link', { name: 'Services' })).not.toHaveClass('active-link');
  });

  it('marks the current page link as active', () => {
    renderWithProviders(<Header />, { path: '/services/itins' });
    expect(screen.getByRole('link', { name: 'Services' })).toHaveClass('active-link');
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveClass('active-link');
  });

  it('should have contact information', () => {
    const { container } = renderWithProviders(<Header />);
    expect(container.querySelector('a[href^="mailto:"]')).toBeTruthy();
    expect(container.querySelector('a[href^="tel:"]')).toBeTruthy();
  });

  it('should display locale-aware contact information (US office in English)', () => {
    const { container } = renderWithProviders(<Header />);
    const us = BUSINESS_INFO.locations.us.contact;
    expect(container.querySelector(`a[href="mailto:${us.email}"]`)).toBeInTheDocument();
    expect(screen.getByText(us.phoneFormatted)).toBeInTheDocument();
  });

  it('shows the Mexico office and Spanish links in Spanish', () => {
    const { container } = renderWithProviders(<Header />, { path: '/es/', locale: 'es-MX' });
    const mx = BUSINESS_INFO.locations.mexico.contact;
    expect(container.querySelector(`a[href="mailto:${mx.email}"]`)).toBeInTheDocument();
    expect(screen.getByText(mx.phoneFormatted)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Servicios' })).toHaveAttribute('href', '/es/services');
  });

  it('should have language switcher component', () => {
    const { container } = renderWithProviders(<Header />);
    expect(container.querySelector('.language-switcher')).toBeInTheDocument();
  });
});
