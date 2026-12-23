export type ProductSlug =
  | '360-photo-booth'
  | 'ai-photo-booth'
  | 'dslr-photo-booth'
  | 'magazine-photo-booth'
  | 'vintage-photo-booth'
  | 'instant-photo-booth'
  | 'mirror-photo-booth'
  | 'strip-photo-booth'
  | 'magnet-photo-booth'

/** `standard` = part of the proposed base configuration; `optional` = available as an add-on or upgrade. */
export type SpecStatus = 'standard' | 'optional'

export interface SpecItem {
  label: string
  detail: string
  status: SpecStatus
}

export type SpecGroupId =
  | 'hardware'
  | 'camera'
  | 'lighting-display'
  | 'software'
  | 'output'
  | 'printing-delivery'
  | 'customisation'
  | 'space-power'
  | 'setup-operations'

export interface SpecGroup {
  id: SpecGroupId
  title: string
  items: SpecItem[]
}

export interface Step {
  title: string
  text: string
}

export interface Faq {
  q: string
  a: string
}

export interface SiteImage {
  src: string
  alt: string
  /** Intrinsic pixel size of the file. Used for Open Graph metadata and aspect-ratio planning. */
  width: number
  height: number
  /** `illustration` images are AI-generated stand-ins and are always disclosed as such in the UI. */
  kind: 'illustration' | 'photo'
}

export interface ChecklistPair {
  standard: string[]
  optional: string[]
}

export interface Product {
  slug: ProductSlug
  name: string
  /** Short label used in cards, e.g. "Magazine". */
  shortName: string
  /** Eyebrow / kicker used on cards. */
  kicker: string
  tagline: string
  summary: string
  seo: { title: string; description: string }
  image: SiteImage | null
  introduction: string[]
  experience: string
  howItWorks: Step[]
  highlights: Step[]
  atAGlance: { label: string; value: string }[]
  specGroups: SpecGroup[]
  rentalInclusions: ChecklistPair
  purchaseConfiguration: ChecklistPair
  /** Ideal use cases (short phrases). */
  useCases: string[]
  /** Slugs from `data/events.ts`. */
  eventSlugs: string[]
  faqs: Faq[]
  related: ProductSlug[]
  blogSlugs: string[]
}
