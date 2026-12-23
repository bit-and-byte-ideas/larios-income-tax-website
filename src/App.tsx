import { Route, Routes } from 'react-router';
import { LocaleProvider } from './i18n/LocaleProvider';
import { isPageAvailable, type Locale } from './i18n/locales';
import { Layout } from './shared/components/layout/Layout';
import { HomePage } from './features/home/pages/HomePage';
import { ServicesPage } from './features/services/pages/ServicesPage';
import { ServiceDetailPage } from './features/services/pages/ServiceDetailPage';
import { BookOnlinePage } from './features/booking/pages/BookOnlinePage';
import { ContactPage } from './features/contact/pages/ContactPage';
import { PrivacyPage } from './features/privacy/pages/PrivacyPage';
import { TermsPage } from './features/terms/pages/TermsPage';
import { NotFoundPage } from './features/not-found/pages/NotFoundPage';

/** The site's pages, mounted once per locale. */
function LocaleRoutes({ locale }: { locale: Locale }) {
  return (
    <LocaleProvider locale={locale}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:id" element={<ServiceDetailPage />} />
          {/* Booking is for the San Diego office: English site only. */}
          {isPageAvailable('/appointments', locale) && (
            <Route path="appointments" element={<BookOnlinePage />} />
          )}
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </LocaleProvider>
  );
}

/**
 * English is served from `/`, Spanish from `/es/`. Wrap in a router
 * (`BrowserRouter` in main.tsx, `MemoryRouter` in tests).
 */
function App() {
  return (
    <Routes>
      <Route path="/es/*" element={<LocaleRoutes locale="es-MX" />} />
      <Route path="/*" element={<LocaleRoutes locale="en-US" />} />
    </Routes>
  );
}

export default App;
