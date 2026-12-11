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

  it('shows the copyright with the current year', () => {
    const { container } = renderWithProviders(<Footer />);
    expect(container.querySelector('.footer-bottom')?.textContent).toContain(getCopyright());
  });

  it('translates the office headings in Spanish', () => {
    const { container } = renderWithProviders(<Footer />, { path: '/es/', locale: 'es-MX' });
    const headings = [...container.querySelectorAll('.footer-location-title')].map(
      h => h.textContent,
    );
    expect(headings).toEqual(['Estados Unidos', 'México']);
  });
});
