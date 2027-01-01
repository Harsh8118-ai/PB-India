import type { ProductSlug, SiteImage, Step } from './product'

export type CityExperienceEventId = 'corporate' | 'brand-activations' | 'weddings'

export interface CityExperienceEvent {
  id: CityExperienceEventId
  navLabel: string
  navDescription: string
  heading: string
  description: string
  eventType: string
  recommendations: ProductSlug[]
  planning: Step[]
  image?: SiteImage
}

/** Editorial content for a city that opts into the rental-first layout.
 * Each city's event advice, featured booths, quote factors and venue notes
 * must be written for its market, not mechanically substituted. */
export interface CityExperienceContent {
  heroHeading: string
  heroImage?: SiteImage
  featured: { slug: ProductSlug; fit: string }[]
  events: CityExperienceEvent[]
  pricingIntro: string
  pricingFactors: Step[]
  principles: Step[]
  gallery: SiteImage[]
  areas: { name: string; context: string }[]
  purchaseDescription: string
  guideSlugs: string[]
}
