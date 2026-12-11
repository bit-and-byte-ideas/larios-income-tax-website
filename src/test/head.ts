/** Reads the SEO tags a page wrote into `document.head`, for assertions in page tests. */

const attribute = (selector: string, name: string) =>
  document.head.querySelector(selector)?.getAttribute(name) ?? null;

interface JsonLdNode {
  '@type'?: string;
  itemListElement?: { name: string; item: string }[];
}

/** The page's JSON-LD `@graph` nodes, or `[]` when it has none. */
function getStructuredData(): JsonLdNode[] {
  const text = document.getElementById('seo-structured-data')?.textContent;
  return text ? ((JSON.parse(text) as { '@graph': JsonLdNode[] })['@graph'] ?? []) : [];
}

export function getHeadSeo() {
  const breadcrumbs =
    getStructuredData().find(node => node['@type'] === 'BreadcrumbList')?.itemListElement ?? [];

  return {
    title: document.title,
    description: attribute('meta[name="description"]', 'content'),
    keywords: attribute('meta[name="keywords"]', 'content'),
    canonical: attribute('link[rel="canonical"]', 'href'),
    ogUrl: attribute('meta[property="og:url"]', 'content'),
    ogTitle: attribute('meta[property="og:title"]', 'content'),
    ogLocale: attribute('meta[property="og:locale"]', 'content'),
    alternates: [...document.head.querySelectorAll('link[rel="alternate"]')].map(link => ({
      hreflang: link.getAttribute('hreflang'),
      href: link.getAttribute('href'),
    })),
    breadcrumbs: breadcrumbs.map(({ name, item }) => ({ name, url: item })),
  };
}

/** Empties `document.head` and the title, so one test's tags do not leak into the next. */
export function resetHead(): void {
  document.head.innerHTML = '';
  document.title = '';
}
