import { describe, expect, it } from 'vitest';
import {
  BUSINESS_SERVICES,
  getAllServices,
  getFeaturedServices,
  getServiceById,
  SERVICE_IMAGE_WIDTHS,
} from './services.constants';

describe('services catalog', () => {
  it('lists the nine services in order', () => {
    expect(getAllServices().map(service => service.id)).toEqual([
      'tax-preparation',
      'immigration-services',
      'translations',
      'e-file-rapid-refund',
      'dual-citizenship',
      'us-citizenship',
      'global-entry-sentri',
      'itins',
      'tourist-visas',
    ]);
  });

  it('has unique ids', () => {
    const ids = BUSINESS_SERVICES.map(service => service.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('features Tax Preparation, Immigration Services and Translations', () => {
    expect(getFeaturedServices().map(service => service.title)).toEqual([
      'Tax Preparation',
      'Immigration Services',
      'Translations',
    ]);
  });

  it('gives every service a title, image, duration and both descriptions', () => {
    for (const locale of ['en-US', 'es-MX'] as const) {
      for (const service of getAllServices(locale)) {
        expect(service.title).toBeTruthy();
        expect(service.image).toBe(`/assets/images/${service.id}.avif`);
        expect(service.imagePosition).toMatch(/^\d+% \d+%$/);
        expect(service.imageAlt).toBeTruthy();
        expect(service.duration).toBeTruthy();
        expect(service.briefDescription.length).toBeGreaterThan(20);
        expect(service.description.length).toBeGreaterThan(service.briefDescription.length);
      }
    }
  });

  it('offers the smaller copies of every photo in its srcset', () => {
    const [service] = getAllServices();
    expect(service.imageSrcSet).toBe(
      '/assets/images/tax-preparation-384.avif 384w, /assets/images/tax-preparation-768.avif 768w, /assets/images/tax-preparation.avif 1536w',
    );
  });

  it('has every photo and its smaller copies in public/assets/images', () => {
    const files = Object.keys(import.meta.glob('/public/assets/images/*.avif')).map(file =>
      file.replace(/^\/public/, ''),
    );
    for (const service of getAllServices()) {
      const base = service.image.replace(/\.avif$/, '');
      expect(files).toContain(service.image);
      for (const width of SERVICE_IMAGE_WIDTHS) {
        expect(files).toContain(`${base}-${width}.avif`);
      }
    }
  });

  it('marks the services that need the immigration disclosure', () => {
    const immigration = getAllServices().filter(service => service.immigration);
    expect(immigration.map(service => service.id)).toEqual([
      'immigration-services',
      'dual-citizenship',
      'us-citizenship',
      'global-entry-sentri',
      'tourist-visas',
    ]);
  });

  it('finds a service by id in each locale', () => {
    expect(getServiceById('itins')?.title).toBe('ITINs');
    expect(getServiceById('translations', 'es-MX')?.title).toBe('Traducciones');
    expect(getServiceById('translations', 'es-MX')?.consultation).toBe('Consulta Gratuita');
  });

  it('returns undefined for an unknown id', () => {
    expect(getServiceById('does-not-exist')).toBeUndefined();
  });
});
