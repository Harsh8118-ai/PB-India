import type { ProductSlug } from '@/types/product'
import type { SiteImage } from '@/types/product'
import { images } from './images'

export interface EventType {
  slug: string
  name: string
  /** One-line description for cards. */
  summary: string
  /** Longer explanation used on /rent. */
  detail: string
  considerations: string[]
  recommended: ProductSlug[]
  image: SiteImage | null
}

export const eventTypes: EventType[] = [
  {
    slug: 'weddings',
    name: 'Weddings & Receptions',
    summary: 'Booths that suit mehendi, sangeet, engagement and reception evenings.',
    detail:
      'Indian weddings run across several functions, each with its own mood. A booth that works for a high-energy sangeet may feel out of place at a quiet engagement lunch, so the format is worth choosing per function rather than once for the whole wedding.',
    considerations: [
      'Match the booth to the function: movement-led formats for sangeet, portrait-led formats for receptions.',
      'Confirm venue access, load-in routes and power points with the venue early.',
      'Share your colour palette and decor so overlays and backdrops can be aligned.',
    ],
    recommended: ['magazine-photo-booth', 'mirror-photo-booth', 'vintage-photo-booth', '360-photo-booth'],
    image: images.galleryWedding,
  },
  {
    slug: 'corporate-events',
    name: 'Corporate Events',
    summary: 'Conferences, offsites, annual days and award nights.',
    detail:
      'At a corporate event a booth is useful when it gives people a reason to interact and leaves them with something shareable. Throughput, branding and how quickly a guest can complete a session usually matter more than novelty.',
    considerations: [
      'Decide whether the goal is networking, branding, or simply a guest keepsake.',
      'Plan for queues: check how long a typical session takes against your guest count.',
      'Share logo files and brand guidelines for overlays, frames and backdrops.',
    ],
    recommended: ['dslr-photo-booth', 'instant-photo-booth', 'ai-photo-booth', 'magazine-photo-booth'],
    image: images.galleryCorporate,
  },
  {
    slug: 'brand-activations',
    name: 'Brand Activations & Product Launches',
    summary: 'Interactive installations that carry a campaign into social feeds.',
    detail:
      'For launches and activations the booth is part of the campaign. The best formats invite participation, carry the brand clearly, and produce content people want to post. Digital delivery and shareable output are usually central.',
    considerations: [
      'Define the campaign hashtag, call to action and any data-capture needs in advance.',
      'Check venue connectivity if the format relies on live sharing or cloud processing.',
      'Confirm consent and privacy wording if guest data or images are collected.',
    ],
    recommended: ['360-photo-booth', 'ai-photo-booth', 'magazine-photo-booth', 'mirror-photo-booth'],
    image: images.p360,
  },
  {
    slug: 'private-celebrations',
    name: 'Birthdays & Private Celebrations',
    summary: 'Birthdays, anniversaries and family gatherings.',
    detail:
      'Private celebrations are usually smaller and more personal. Guests of different ages tend to take part, so simple, tactile formats with a physical keepsake often work especially well.',
    considerations: [
      'Choose a format all ages can use without instructions.',
      'Check indoor space; many private venues are smaller than banquet halls.',
      'Printed keepsakes suit family gatherings well; ask about printing options.',
    ],
    recommended: ['strip-photo-booth', 'magnet-photo-booth', 'instant-photo-booth', 'vintage-photo-booth'],
    image: images.galleryFamily,
  },
  {
    slug: 'exhibitions',
    name: 'Exhibitions & Trade Shows',
    summary: 'Stall activations that draw footfall and capture content.',
    detail:
      'On an exhibition floor a booth competes for attention with every other stand. Compact footprints, fast sessions and obvious branding matter, as does knowing the hall’s rules on power, rigging and floor space.',
    considerations: [
      'Request the exhibitor manual early for power, space and branding rules.',
      'Pick a compact format if floor space is tightly allocated.',
      'Plan staffing and queue flow so the stand stays inviting.',
    ],
    recommended: ['instant-photo-booth', 'magnet-photo-booth', 'dslr-photo-booth', 'ai-photo-booth'],
    image: images.pAi,
  },
  {
    slug: 'hospitality-events',
    name: 'Hotels & Hospitality Events',
    summary: 'Hotel launches, festive events and guest experiences.',
    detail:
      'Hotels and resorts host weddings, festive celebrations and guest events throughout the year. Booths here should look at home in refined interiors, so finish, lighting and footprint are part of the decision.',
    considerations: [
      'Share lobby or ballroom dimensions and any restrictions on equipment placement.',
      'Plan load-in times around other bookings in the property.',
      'Choose finishes that suit the interior, such as framed mirrors or classic cabins.',
    ],
    recommended: ['mirror-photo-booth', 'vintage-photo-booth', 'magazine-photo-booth', 'dslr-photo-booth'],
    image: images.pMirror,
  },
]

export function getEventType(slug: string) {
  return eventTypes.find((e) => e.slug === slug)
}
