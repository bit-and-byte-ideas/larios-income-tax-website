import { useEffect } from 'react';
import { updateMetaTag } from './seo';

/** What `index.html` ships, and what every real page should have. */
const INDEXABLE = 'index, follow';

/**
 * Asks search engines not to index the page while it is mounted: the hosting serves unknown URLs
 * with the app shell and status 200, so without this a "not found" page could be indexed.
 * Sets the tab title too, because no `usePageSeo()` call does it for these pages.
 */
export function useNoIndex(title: string, active = true): void {
  useEffect(() => {
    if (!active) return;

    document.title = title;
    updateMetaTag({ name: 'robots', content: 'noindex' });

    return () => updateMetaTag({ name: 'robots', content: INDEXABLE });
  }, [title, active]);
}
