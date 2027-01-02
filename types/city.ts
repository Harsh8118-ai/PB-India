import type { Faq, ProductSlug, SiteImage } from './product'

export type CitySlug =
  | 'delhi'
  | 'noida'
  | 'gurugram'
  | 'ghaziabad'
  | 'jaipur'
  | 'udaipur'
  | 'dehradun'
  | 'chandigarh'
  | 'mumbai'
  | 'bengaluru'
  | 'ahmedabad'
  | 'gandhinagar'
  | 'pune'
  | 'bhopal'
  | 'faridabad'
  | 'hyderabad'

/** Standard sections of a city landing page, in their default order. The hero and final CTA are fixed. */
export type CitySectionId = 'intro' | 'services' | 'booths' | 'events' | 'local' | 'venue' | 'quick-enquiry' | 'process' | 'faq' | 'links'

/** An optional extra section for one city, rendered after a standard section (or straight after the hero). */
export interface CityExtraSection {
  after: CitySectionId | 'hero'
  eyebrow: string
  heading: string
  paragraphs: string[]
  links?: { label: string; href: string }[]
  /** Optional image gallery shown under the text (use for a city-specific gallery). */
  images?: SiteImage[]
  tone?: 'plain' | 'band'
}

/**
 * Per-city page customisation. Everything here is optional; a city without it
 * renders the standard page. For arbitrary layout changes use `cityExtensions`
 * in `components/city-landing/city-extensions.ts`.
 */
export interface CityCustomisation {
  /** Reorder or omit standard sections. Sections left out of the list are hidden. */
  sectionOrder?: CitySectionId[]
  extraSections?: CityExtraSection[]
}

export interface CitySection {
  heading: string
  text: string
}

export interface City {
  slug: CitySlug
  /** Public-facing name, e.g. "Bengaluru". */
  name: string
  state: string
  seo: { title: string; description: string; image?: SiteImage }
  tagline: string
  /** Short one-line descriptor used on cards. */
  blurb: string
  intro: string[]
  /** Weddings, receptions and private celebrations in this city. */
  weddings: CitySection
  /** Corporate, institutional and brand events in this city. */
  corporate: CitySection
  /** Local event considerations (three distinct points). */
  localContext: { title: string; text: string }[]
  /** Slugs from `data/events.ts`. */
  eventSlugs: string[]
  /** Venue and setup considerations. */
  venueSetup: string[]
  /** City-specific line shown in the booking process. */
  bookingNote: string
  /** City-specific product notes; newly added formats can use their catalogue summary. */
  productNotes: { slug: ProductSlug; note: string }[]
  faqs: Faq[]
  nearby: CitySlug[]
  /** Well-known event areas. Descriptive only, not a coverage limit. */
  areas: string[]
  image: SiteImage | null
  customisation?: CityCustomisation
}
