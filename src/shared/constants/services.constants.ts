import type { Locale } from '../../i18n/locales';
import { translate, type MessageKey } from '../../i18n/translate';
import type { Service } from '../models/service.model';

/** Duration labels available in the message catalogs (`services.duration.*`). */
type DurationKey = Extract<MessageKey, `services.duration.${string}`>;

/** Service ids that have title/brief/description strings in the message catalogs. */
type ServiceIdOf<Key> = Key extends `services.${infer Id}.title` ? Id : never;
export type ServiceId = ServiceIdOf<MessageKey>;

interface ServiceDefinition {
  id: ServiceId;
  image: string;
  /** CSS `object-position` that keeps the subject in frame in the wide cards on the services list. */
  imagePosition: string;
  duration: DurationKey;
  featured: boolean;
  /**
   * Immigration service: its page must say, in the page's language, that we are not attorneys
   * (California Business and Professions Code section 22442.2).
   */
  immigration?: boolean;
}

/**
 * Centralized business services catalog for Lario's Income Tax.
 *
 * This is the single source of truth for all services offered. Services marked
 * as `featured: true` also appear on the home page.
 *
 * To add a new service:
 * 1. Add its `services.<id>.title`, `.imageAlt`, `.brief` and `.description` strings to
 *    `src/i18n/messages.en.ts` and `src/i18n/messages.es.ts`.
 * 2. Add an entry to this array (the `id` must match the message keys).
 * 3. Save its image as `public/assets/images/<id>.avif`, 1536 x 1024 px, and make its smaller
 *    copies with `scripts/make-image-variants.sh public/assets/images/<id>.avif 384 768`.
 */
export const BUSINESS_SERVICES: readonly ServiceDefinition[] = [
  {
    id: 'tax-preparation',
    image: '/assets/images/tax-preparation.avif',
    imagePosition: '50% 25%',
    duration: 'services.duration.45min',
    featured: true,
  },
  {
    id: 'immigration-services',
    image: '/assets/images/immigration-services.avif',
    imagePosition: '50% 30%',
    duration: 'services.duration.45min',
    featured: true,
    immigration: true,
  },
  {
    id: 'translations',
    image: '/assets/images/translations.avif',
    imagePosition: '50% 55%',
    duration: 'services.duration.45min',
    featured: true,
  },
  {
    id: 'e-file-rapid-refund',
    image: '/assets/images/e-file-rapid-refund.avif',
    imagePosition: '50% 50%',
    duration: 'services.duration.45min',
    featured: false,
  },
  {
    id: 'dual-citizenship',
    image: '/assets/images/dual-citizenship.avif',
    imagePosition: '50% 38%',
    duration: 'services.duration.45min',
    featured: false,
    immigration: true,
  },
  {
    id: 'us-citizenship',
    image: '/assets/images/us-citizenship.avif',
    imagePosition: '50% 12%',
    duration: 'services.duration.45min',
    featured: false,
    immigration: true,
  },
  {
    id: 'global-entry-sentri',
    image: '/assets/images/global-entry-sentri.avif',
    imagePosition: '50% 60%',
    duration: 'services.duration.45min',
    featured: false,
    immigration: true,
  },
  {
    id: 'itins',
    image: '/assets/images/itins.avif',
    imagePosition: '50% 50%',
    duration: 'services.duration.45min',
    featured: false,
  },
  {
    id: 'tourist-visas',
    image: '/assets/images/tourist-visas.avif',
    imagePosition: '50% 35%',
    duration: 'services.duration.45min',
    featured: false,
    immigration: true,
  },
];

/** Size of every service photo, so a page reserves its space before the photo loads. */
export const SERVICE_IMAGE_SIZE = { width: 1536, height: 1024 } as const;

/** Widths of the smaller copy of each photo, saved as `<id>-<width>.avif` next to it. */
export const SERVICE_IMAGE_WIDTHS = [384, 768] as const;

/** `srcset` for a service photo: the smaller copies, then the full-size photo. */
function serviceImageSrcSet(image: string): string {
  const base = image.replace(/\.avif$/, '');
  return [
    ...SERVICE_IMAGE_WIDTHS.map(width => `${base}-${width}.avif ${width}w`),
    `${image} ${SERVICE_IMAGE_SIZE.width}w`,
  ].join(', ');
}

function toService(definition: ServiceDefinition, locale: Locale): Service {
  const t = (key: MessageKey) => translate(locale, key);
  return {
    id: definition.id,
    title: t(`services.${definition.id}.title`),
    image: definition.image,
    imageSrcSet: serviceImageSrcSet(definition.image),
    imagePosition: definition.imagePosition,
    imageAlt: t(`services.${definition.id}.imageAlt`),
    duration: t(definition.duration),
    consultation: t('services.freeConsultation'),
    featured: definition.featured,
    immigration: definition.immigration ?? false,
    briefDescription: t(`services.${definition.id}.brief`),
    description: t(`services.${definition.id}.description`),
  };
}

/**
 * Helper function to get all services
 */
export function getAllServices(locale: Locale = 'en-US'): Service[] {
  return BUSINESS_SERVICES.map(definition => toService(definition, locale));
}

/**
 * Helper function to get services filtered by featured status
 */
export function getFeaturedServices(locale: Locale = 'en-US'): Service[] {
  return getAllServices(locale).filter(service => service.featured);
}

/**
 * Helper function to get a service by ID
 */
export function getServiceById(id: string, locale: Locale = 'en-US'): Service | undefined {
  const definition = BUSINESS_SERVICES.find(service => service.id === id);
  return definition ? toService(definition, locale) : undefined;
}
