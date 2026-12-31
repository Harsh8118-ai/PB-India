import type { ProductSlug, SiteImage } from '@/types/product'
import { images } from './images'

/**
 * The Delhi layout has its own content, but its product definitions, metadata,
 * service-area data and contact flow are still shared with the rest of the site.
 * Replace the illustration slots with approved photos in data/images.ts.
 */
export const delhiPage = {
  flagship: [
    { slug: 'magazine-photo-booth', fit: 'Receptions · Galas · Brand launches' },
    { slug: 'mirror-photo-booth', fit: 'Weddings · Hospitality · Private events' },
    { slug: 'vintage-photo-booth', fit: 'Classic settings · Weddings · Celebrations' },
    { slug: 'instant-photo-booth', fit: 'Engagements · Corporate events · Keepsakes' },
  ] satisfies { slug: ProductSlug; fit: string }[],
  corporateImage: images.delhiCorporate,
  weddingImage: images.delhiWedding,
  purchaseImage: images.delhiPurchase,
  /** Render only when these are approved, authentic photos, not illustrations. */
  gallery: [] as SiteImage[],
  eventChoices: [
    { title: 'Corporate events', text: 'Conferences, galas, annual days and employee engagement.', href: '#corporate' },
    { title: 'Luxury weddings', text: 'Reception portraits, wedding functions and meaningful keepsakes.', href: '#weddings' },
    { title: 'Brand activations', text: 'Product launches, exhibitions and campaign experiences.', href: '#brand-activations' },
  ],
  corporateUses: [
    { title: 'Product launches', text: 'Plan an installation that reflects the launch identity and invites guests to take part.' },
    { title: 'Exhibitions & trade shows', text: 'Choose a suitable footprint and output for the stall layout, expected footfall and visitor flow.' },
    { title: 'Galas & employee events', text: 'Create a portrait experience that complements the event and gives guests a shareable moment.' },
  ],
  weddingFits: [
    { event: 'Reception', products: ['magazine-photo-booth', 'mirror-photo-booth'] },
    { event: 'Sangeet', products: ['360-photo-booth'] },
    { event: 'Engagement', products: ['vintage-photo-booth', 'instant-photo-booth'] },
    { event: 'Mehendi', products: ['strip-photo-booth', 'instant-photo-booth'] },
    { event: 'Private celebrations', products: ['vintage-photo-booth', 'magnet-photo-booth'] },
  ] satisfies { event: string; products: ProductSlug[] }[],
  principles: [
    { title: 'Bespoke customisation', text: 'Discuss cover designs, branding, colour and output around your creative brief.' },
    { title: 'Premium presentation', text: 'Choose a booth format that complements your event space and photographic style.' },
    { title: 'Thoughtful execution', text: 'Agree availability, configuration, access, setup timing and deliverables before confirming.' },
    { title: 'Experience-led planning', text: 'Select the format based on how guests participate, not simply the equipment.' },
  ],
  quoteFactors: [
    { title: 'Booth format & duration', text: 'The selected experience and the hours it will operate.' },
    { title: 'Guest count & workflow', text: 'Likely participation, session flow and staffing requirements.' },
    { title: 'Design & output', text: 'Branding, artwork, printing or digital deliverables, as applicable.' },
    { title: 'Venue logistics', text: 'Access, transport, equipment, setup and any agreed upgrades.' },
  ],
  areas: [
    { name: 'South Delhi', context: 'Private celebrations, weddings and banquet settings.' },
    { name: 'Aerocity', context: 'Hotel events, conferences and brand launches.' },
    { name: 'Central Delhi', context: 'Corporate, institutional and private events.' },
    { name: 'West Delhi', context: 'Banquet weddings and family gatherings.' },
    { name: 'Dwarka', context: 'Weddings, hospitality and business gatherings.' },
  ],
} as const
