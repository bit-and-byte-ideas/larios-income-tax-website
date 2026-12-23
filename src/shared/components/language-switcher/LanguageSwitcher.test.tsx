import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useLocation } from 'react-router';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { LanguageSwitcher } from './LanguageSwitcher';

function CurrentPath() {
  return <output>{useLocation().pathname}</output>;
}

function SwitcherWithPath() {
  return (
    <>
      <LanguageSwitcher />
      <CurrentPath />
    </>
  );
}

describe('LanguageSwitcher', () => {
  it('disables the button for the current language', () => {
    renderWithProviders(<LanguageSwitcher />);
    expect(screen.getByRole('button', { name: 'Switch to English' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Switch to English' })).toHaveClass('active');
    expect(screen.getByRole('button', { name: 'Switch to Español' })).toBeEnabled();
  });

  it('moves an English page to its Spanish URL', async () => {
    renderWithProviders(<SwitcherWithPath />, { path: '/services/itins' });
    await userEvent.click(screen.getByRole('button', { name: 'Switch to Español' }));
    expect(screen.getByRole('status')).toHaveTextContent('/es/services/itins');
  });

  it('moves a Spanish page to its English URL', async () => {
    renderWithProviders(<SwitcherWithPath />, { path: '/es/contact', locale: 'es-MX' });
    await userEvent.click(screen.getByRole('button', { name: 'Cambiar a English' }));
    expect(screen.getByRole('status')).toHaveTextContent(/^\/contact$/);
  });

  it.each(['/appointments', '/appointments/', '/Appointments'])(
    'moves the English-only booking page (%s) to the Spanish contact page',
    async path => {
      renderWithProviders(<SwitcherWithPath />, { path });
      await userEvent.click(screen.getByRole('button', { name: 'Switch to Español' }));
      expect(screen.getByRole('status')).toHaveTextContent(/^\/es\/contact$/);
    },
  );

  it('moves the Spanish home page to the English home page', async () => {
    renderWithProviders(<SwitcherWithPath />, { path: '/es/', locale: 'es-MX' });
    await userEvent.click(screen.getByRole('button', { name: 'Cambiar a English' }));
    expect(screen.getByRole('status')).toHaveTextContent(/^\/$/);
  });
});
