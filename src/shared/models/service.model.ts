/**
 * Represents a business service offered by Lario's Income Tax, with its text
 * resolved in one locale.
 */
export interface Service {
  /** Unique identifier for the service (kebab-case) */
  id: string;

  /** Display title of the service */
  title: string;

  /** Path to the service image */
  image: string;

  /** `srcset` with the smaller copies of the image, so the browser picks one near its display size */
  imageSrcSet: string;

  /** CSS `object-position` for the wide crop on the services list */
  imagePosition: string;

  /** Alternative text for the image where it stands alone (detail page) */
  imageAlt: string;

  /** Estimated duration of the service */
  duration: string;

  /** Consultation information */
  consultation: string;

  /** Whether this service should be featured on the home page */
  featured: boolean;

  /** True for immigration services, whose pages show the "not attorneys" disclosure. */
  immigration: boolean;

  /** Brief description displayed on services list page */
  briefDescription: string;

  /** Detailed description displayed on service detail page */
  description: string;
}
