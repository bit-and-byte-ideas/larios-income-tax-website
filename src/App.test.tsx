import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { BUSINESS_INFO } from './shared/constants/business-info.constants';
import { renderApp } from './test/render';

describe('App', () => {
  it('should create the app', () => {
    const { container } = renderApp('/');
    expect(container.querySelector('.site-header')).toBeInTheDocument();
    expect(container.querySelector('main')).toBeInTheDocument();
    expect(container.querySelector('.site-footer')).toBeInTheDocument();
  });

  it('should render header with logo', () => {
    const { container } = renderApp('/');
    const logoImg = container.querySelector('.header-logo-icon') as HTMLImageElement;
    expect(logoImg).toBeTruthy();
    expect(logoImg.src).toContain('larios_header_logo_transparent.avif');
    expect(logoImg.alt).toBe(`${BUSINESS_INFO.name} Logo`);
  });

  it.each([
    ['/', 'FEEL THE LARIOS'],
    ['/services', 'OUR SERVICES'],
    ['/services/tax-preparation', 'Tax Preparation'],
    ['/appointments', 'Book Online'],
    ['/contact', 'CONTACT US'],
    ['/privacy', 'Privacy Policy'],
    ['/terms', 'Terms and Conditions'],
  ])('renders the English page at %s', (path, heading) => {
    renderApp(path);
    expect(screen.getByRole('heading', { level: 1, name: new RegExp(heading, 'i') })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en-US');
  });

  it.each([
    ['/es/', 'SIENTE LA DIFERENCIA'],
    ['/es/services', 'NUESTROS SERVICIOS'],
    ['/es/services/tax-preparation', 'Preparación de Impuestos'],
    ['/es/appointments', 'Reservar en Línea'],
    ['/es/contact', 'CONTÁCTENOS'],
    ['/es/privacy', 'Aviso de Privacidad'],
    ['/es/terms', 'Términos y Condiciones'],
  ])('renders the Spanish page at %s', (path, heading) => {
    renderApp(path);
    expect(screen.getByRole('heading', { level: 1, name: new RegExp(heading, 'i') })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('es-MX');
  });

  it.each([
    ['/book-online', 'Page not found'],
    ['/es/book-online', 'Página no encontrada'],
  ])('no longer serves the old booking URL %s', (path, notFound) => {
    renderApp(path);
    expect(screen.getByRole('heading', { name: notFound })).toBeInTheDocument();
    expect(screen.queryByTitle(/calendar|calendario/i)).not.toBeInTheDocument();
  });

  it('switching language on the booking page asks again before showing the other office', async () => {
    const user = userEvent.setup();
    renderApp('/appointments');
    await user.click(screen.getByRole('button', { name: 'Show booking calendar' }));
    expect(screen.getByTitle(/San Diego/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Switch to Español' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Reservar en Línea' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('es-MX');
    expect(screen.queryByTitle(/calendar|calendario/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Mostrar calendario de citas' }));
    expect(screen.getByTitle(/Tijuana/)).toBeInTheDocument();
  });

  it('keeps not-found pages out of search results, and lets real pages back in', async () => {
    const user = userEvent.setup();
    const robots = () => document.head.querySelector('meta[name="robots"]')?.getAttribute('content');

    renderApp('/no-such-page');
    expect(robots()).toBe('noindex');
    expect(document.title).toContain('Page not found');

    await user.click(screen.getByRole('link', { name: 'Back to the home page' }));
    expect(robots()).toBe('index, follow');
  });

  it('shows a not-found page for unknown URLs in each locale', () => {
    const { unmount } = renderApp('/no-such-page');
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    unmount();
    renderApp('/es/no-such-page');
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
  });

  it('navigates between pages from the header', async () => {
    const user = userEvent.setup();
    renderApp('/');
    await user.click(screen.getByRole('link', { name: 'Services' }));
    expect(screen.getByRole('heading', { level: 1, name: /our services/i })).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: /^TRANSLATIONS/ }));
    expect(screen.getByRole('heading', { level: 1, name: 'Translations' })).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: 'Contact' }));
    expect(screen.getByRole('heading', { level: 1, name: 'CONTACT US' })).toBeInTheDocument();
  });

  it('reaches the booking page from the header and from a service page', async () => {
    const user = userEvent.setup();
    renderApp('/');
    await user.click(screen.getByRole('link', { name: 'Book Online' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Book Online' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Show booking calendar' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Services' }));
    await user.click(screen.getByRole('link', { name: /^ITINs/i }));
    // The service page's own button, not the header's nav link.
    await user.click(within(screen.getByRole('main')).getByRole('link', { name: 'Book Online' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Book Online' })).toBeInTheDocument();
  });

  it('switches language and keeps the current page', async () => {
    const user = userEvent.setup();
    renderApp('/services');
    await user.click(screen.getByRole('button', { name: 'Switch to Español' }));
    expect(screen.getByRole('heading', { level: 1, name: /nuestros servicios/i })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('es-MX');
    await user.click(screen.getByRole('button', { name: 'Cambiar a English' }));
    expect(screen.getByRole('heading', { level: 1, name: /our services/i })).toBeInTheDocument();
  });
});
