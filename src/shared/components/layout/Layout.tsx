import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Header } from '../header/Header';
import { Footer } from '../footer/Footer';

/** Scrolls to the top of the page after every navigation. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Instant, not the smooth scrolling set in index.css. A smooth scroll that is still running can
    // override the reset (WebKit) or shift it (Chromium), so repeat it on the next frame.
    const reset = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    reset();
    const frame = requestAnimationFrame(reset);
    return () => cancelAnimationFrame(frame);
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
