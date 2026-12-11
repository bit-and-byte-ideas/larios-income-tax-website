import { useEffect } from 'react';
import type { GeoMetadata, JsonLd, PageMetadata } from '../../shared/models/seo.model';
import {
  addMultipleStructuredData,
  removeStructuredData,
  setGeoMetadata,
  setPageMetadata,
} from './seo';

export interface PageSeo {
  metadata: PageMetadata;
  geo?: GeoMetadata;
  /** JSON-LD schemas, published together as one `@graph`. */
  structuredData?: JsonLd[];
}

/**
 * Applies a page's SEO metadata while it is mounted and removes its structured data
 * when it unmounts. Pass a memoized value (`useMemo`) so it is applied only when it changes;
 * `null` applies nothing.
 */
export function usePageSeo(seo: PageSeo | null): void {
  useEffect(() => {
    if (!seo) return;

    setPageMetadata(seo.metadata);
    if (seo.geo) setGeoMetadata(seo.geo);
    if (seo.structuredData) addMultipleStructuredData(seo.structuredData);

    return () => removeStructuredData();
  }, [seo]);
}
