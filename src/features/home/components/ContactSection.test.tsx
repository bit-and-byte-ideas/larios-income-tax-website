import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SOCIAL_MEDIA_LINKS } from '../../../shared/constants/social-media.constants';
import { renderWithProviders } from '../../../test/render';
import { ContactSection } from './ContactSection';

describe('ContactSection', () => {
  it('should create', () => {
    const { container } = renderWithProviders(<ContactSection />);
    expect(container.querySelector('.contact-section')).toBeInTheDocument();
  });

  it('should display "GET IN TOUCH" heading', () => {
    const { container } = renderWithProviders(<ContactSection />);
    expect(container.querySelector('.contact-heading')?.textContent).toContain('GET IN TOUCH');
  });

  it('should display introduction text', () => {
    const { container } = renderWithProviders(<ContactSection />);
    expect(container.querySelectorAll('.intro-text').length).toBeGreaterThan(0);
  });

  it('should have Contact Us button', () => {
    const { container } = renderWithProviders(<ContactSection />);
    const contactButton = container.querySelector('.contact-button');
    expect(contactButton).toBeTruthy();
    expect(contactButton?.textContent?.trim()).toBe('Contact Us');
  });

  it('should link the Contact Us button to the contact page', () => {
    renderWithProviders(<ContactSection />);
    expect(screen.getByRole('link', { name: 'Contact Us' })).toHaveAttribute('href', '/contact');
  });

  it('should link the Contact Us button to the Spanish contact page in Spanish', () => {
    renderWithProviders(<ContactSection />, { path: '/es/', locale: 'es-MX' });
    expect(document.querySelector('.contact-button')).toHaveAttribute('href', '/es/contact');
  });

  it('should display "Stay Connected" social heading', () => {
    const { container } = renderWithProviders(<ContactSection />);
    expect(container.querySelector('.social-heading')?.textContent).toContain('Stay Connected');
  });

  it('should display social media description text', () => {
    const { container } = renderWithProviders(<ContactSection />);
    expect(container.querySelector('.social-text')).toBeTruthy();
  });

  it('should render Facebook link with correct URL and description', () => {
    renderWithProviders(<ContactSection />);
    const facebookLink = screen.getByRole('link', { name: 'Follow us on Facebook' });
    expect(facebookLink).toHaveAttribute('href', SOCIAL_MEDIA_LINKS.facebook);
    expect(facebookLink.querySelector('.social-name')?.textContent).toBe('Facebook');
    expect(facebookLink.querySelector('.social-description')?.textContent).toContain('tax tips');
  });

  it('should render Instagram link with correct URL and description', () => {
    renderWithProviders(<ContactSection />);
    const instagramLink = screen.getByRole('link', { name: 'Follow us on Instagram' });
    expect(instagramLink).toHaveAttribute('href', SOCIAL_MEDIA_LINKS.instagram);
    expect(instagramLink.querySelector('.social-name')?.textContent).toBe('Instagram');
    expect(instagramLink.querySelector('.social-description')?.textContent).toContain(
      'tax season',
    );
  });

  it('should have two social media links', () => {
    const { container } = renderWithProviders(<ContactSection />);
    expect(container.querySelectorAll('.social-link').length).toBe(2);
  });

  it('should have social media icons', () => {
    const { container } = renderWithProviders(<ContactSection />);
    expect(container.querySelectorAll('.social-icon').length).toBe(2);
  });
});
