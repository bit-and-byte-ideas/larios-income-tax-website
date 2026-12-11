import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import App from '../App';
import { LocaleProvider } from '../i18n/LocaleProvider';
import type { Locale } from '../i18n/locales';

interface RenderOptions {
  /** The URL the router starts at. Default `/`. */
  path?: string;
  /** The route pattern the element is mounted at, e.g. `/services/:id`. Default `*`. */
  routePath?: string;
  locale?: Locale;
}

/** Renders one component inside a router and locale, the way a page mounts it. */
export function renderWithProviders(
  ui: ReactElement,
  { path = '/', routePath = '*', locale = 'en-US' }: RenderOptions = {},
) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <LocaleProvider locale={locale}>
        <Routes>
          <Route path={routePath} element={ui} />
        </Routes>
      </LocaleProvider>
    </MemoryRouter>,
  );
}

/** Renders the whole app at a URL, header and footer included. */
export function renderApp(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}
