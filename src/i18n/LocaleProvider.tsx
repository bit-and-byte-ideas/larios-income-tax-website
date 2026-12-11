import { useEffect, type ReactNode } from 'react';
import { LocaleContext } from './locale-context';
import type { Locale } from './locales';

interface LocaleProviderProps {
  locale: Locale;
  children: ReactNode;
}

/** Provides the page locale and keeps `<html lang>` in step with it. */
export function LocaleProvider({ locale, children }: LocaleProviderProps) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}
