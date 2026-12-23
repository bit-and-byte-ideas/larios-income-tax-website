/** Every page of the site, as served in each language. */
export const SERVICE_IDS = [
  'tax-preparation',
  'immigration-services',
  'translations',
  'e-file-rapid-refund',
  'dual-citizenship',
  'us-citizenship',
  'global-entry-sentri',
  'itins',
  'tourist-visas',
] as const;

const APP_PATHS = [
  '/',
  '/services',
  ...SERVICE_IDS.map(id => `/services/${id}`),
  '/appointments',
  '/contact',
  '/privacy',
  '/terms',
];

/** Pages on the English site only: booking is for the San Diego office. */
export const ENGLISH_ONLY_PATHS = ['/appointments'];

export const ENGLISH_PATHS = APP_PATHS;
export const SPANISH_PATHS = APP_PATHS.filter(path => !ENGLISH_ONLY_PATHS.includes(path)).map(
  path => (path === '/' ? '/es/' : `/es${path}`),
);
export const ALL_PATHS = [...ENGLISH_PATHS, ...SPANISH_PATHS];
