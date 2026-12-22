import type { Faq, ProductSlug, SiteImage } from './product'

export type CitySlug =
  | 'delhi'
  | 'noida'
  | 'gurugram'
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

export interface CitySection {
  heading: string
  text: string
}

export interface City {
  slug: CitySlug
  /** Public-facing name, e.g. "Bengaluru". */
  name: string
  state: string
  seo: { title: string; description: string }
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
  /** One city-specific note for each of the nine booths. */
  productNotes: { slug: ProductSlug; note: string }[]
  faqs: Faq[]
  nearby: CitySlug[]
  /** Well-known event areas. Descriptive only, not a coverage limit. */
  areas: string[]
  image: SiteImage | null
}
