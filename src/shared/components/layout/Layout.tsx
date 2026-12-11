import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Header } from '../header/Header';
import { Footer } from '../footer/Footer';

/** Scrolls to the top of the page after every navigation. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/** Page shell: header, the routed page, footer. */
export function Layout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
