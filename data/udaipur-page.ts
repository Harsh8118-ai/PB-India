import type { CityExperienceContent } from '@/types/city-experience'
import { images } from './images'

/** Udaipur-specific destination-event editorial. Generic concept media is
 * labelled by the shared layout; no claim of previous palace or lake venues.
 * Add only approved genuine event photographs to the gallery. */
export const udaipurPage = {
  heroHeading: 'Premium Photo Booth Rentals in Udaipur',
  heroImage: images.galleryWedding,
  featured: [
    { slug: 'magazine-photo-booth', fit: 'Destination receptions · Personalised editorial covers' },
    { slug: 'mirror-photo-booth', fit: 'Palace-inspired ballrooms · Formal guest portraits' },
    { slug: 'dslr-photo-booth', fit: 'Welcome dinners · Studio-style portraits · Gala events' },
    { slug: 'instant-photo-booth', fit: 'Mehendi · Travelling guests · Printed keepsakes' },
  ],
  events: [
    {
      id: 'weddings',
      navLabel: 'Luxury weddings',
      navDescription: 'Lake-view receptions, destination celebrations and multi-day wedding functions.',
      heading: 'Luxury destination wedding photo booth rentals in Udaipur',
      description: 'For an Udaipur destination wedding, a photo experience can give travelling guests a personal keepsake of the celebration without competing with the setting. Consider a personalised magazine portrait at the reception, an elegant mirror experience in a formal ballroom, or a compact instant-print station for a welcome dinner or mehendi. A vintage cabin can complement a courtyard where access permits, while a 360 video booth needs a suitable, level installation area and sufficient clearances.',
      eventType: 'Destination wedding or private celebration',
      recommendations: ['magazine-photo-booth', 'mirror-photo-booth', 'instant-photo-booth', 'vintage-photo-booth', 'dslr-photo-booth'],
      planning: [
        { title: 'Design for the guest journey', text: 'Share the welcome event, daytime ceremonies, sangeet and reception schedule. Decide which function needs portraits, printed keepsakes or video, rather than assuming one format fits every venue.' },
        { title: 'Check waterfront and heritage access', text: 'Confirm whether the approved space is reached by vehicle, service lift, stairs or a venue-managed transfer. Share clearance, weight and access restrictions with the planner before selecting a larger format.' },
        { title: 'Plan personal keepsakes', text: 'Discuss wedding stationery, names, cover artwork and print layouts. Agree how guests will receive prints or digital files across the functions, including any requested delivery requirements.' },
      ],
      image: images.galleryGarden,
    },
    {
      id: 'corporate',
      navLabel: 'Corporate events',
      navDescription: 'Leadership retreats, incentive travel, hotel conferences and gala dinners.',
      heading: 'Corporate hospitality and photo booth experiences in Udaipur',
      description: 'For a leadership retreat, incentive trip or recognition gala at an Udaipur hotel or resort, the booth should support the programme and hospitality experience. Studio-style DSLR portraits can suit formal delegate or team photography, a branded magazine cover can reflect an awards theme, and an instant-print setup can offer a welcome-evening souvenir when space or session time is limited.',
      eventType: 'Corporate retreat, conference or incentive event',
      recommendations: ['dslr-photo-booth', 'magazine-photo-booth', 'instant-photo-booth', 'mirror-photo-booth'],
      planning: [
        { title: 'Fit the retreat itinerary', text: 'Share delegate arrivals, meetings, excursions and dinner timings. Decide when the booth should operate and how guests will circulate during social or networking periods.' },
        { title: 'Preserve the hospitality aesthetic', text: 'Provide approved company artwork, recognition themes and the hotel’s styling requirements. Discuss an output and setup that complement the property rather than obstruct its spaces.' },
        { title: 'Coordinate the destination crew', text: 'Share the exact property, producer and venue contact, service access windows and any transfer arrangements. Confirm the agreed scope, configuration and schedule before committing.' },
      ],
    },
    {
      id: 'brand-activations',
      navLabel: 'Brand activations',
      navDescription: 'Luxury hospitality campaigns, lifestyle showcases and intimate brand launches.',
      heading: 'Photo-led brand activations and hospitality campaigns in Udaipur',
      description: 'For a lifestyle showcase, hospitality promotion or curated brand launch, design the experience around the campaign story and the guest setting. An editorial magazine cover or controlled portrait setup can carry a visual identity, while instant photographs or magnets offer a portable reminder for visiting guests. AI or video experiences can be discussed where the venue and required connectivity or equipment clearances are suitable.',
      eventType: 'Brand activation or hospitality campaign',
      recommendations: ['magazine-photo-booth', 'dslr-photo-booth', 'magnet-photo-booth', 'ai-photo-booth'],
      planning: [
        { title: 'Agree the campaign identity', text: 'Share approved brand assets, styling references and the target audience. Discuss the cover, template or creative portrait concept before confirming the chosen format.' },
        { title: 'Confirm the approved location', text: 'For a terrace, heritage interior or waterfront setting, confirm property permissions, sheltered space, suitable power, equipment access and safe guest circulation.' },
        { title: 'Agree guest output and delivery', text: 'Discuss print quantities, digital sharing, connectivity and consent requirements as applicable. Agencies can raise client-facing presentation and white-label requirements during enquiry.' },
      ],
    },
  ],
  pricingIntro: 'The cost of a photo booth rental in Udaipur reflects the chosen experience, the destination schedule and the venue’s access arrangements. A single hotel reception, several wedding functions at different sites and a compact welcome-evening print setup each have a different scope. Send the exact property, dates, operating hours and desired output for a tailored quotation.',
  pricingFactors: [
    { title: 'Function schedule and format', text: 'Selected booth, event dates, operating windows, separate functions and any requested equipment changes.' },
    { title: 'Destination access and transport', text: 'Approved loading points, transfer requirements, installation constraints, travel and any agreed relocation between venues.' },
    { title: 'Guest participation and keepsakes', text: 'Expected session flow, print quantities or digital deliverables, and the staffing or operating requirements agreed for the event.' },
    { title: 'Personalisation and production', text: 'Wedding stationery, approved brand artwork, cover design, output templates and any requested configuration changes.' },
  ],
  principles: [
    { title: 'Considered venue fit', text: 'Discuss the footprint, equipment access and styling around the actual hotel, heritage or waterfront setting.' },
    { title: 'Meaningful destination keepsakes', text: 'Choose the output around the guest experience, from portable printed portraits to personal editorial covers.' },
    { title: 'Creative consistency across functions', text: 'Plan approved artwork and the experience around the wedding planner’s or event producer’s brief and timetable.' },
    { title: 'Clear destination coordination', text: 'Confirm logistics, venue permissions, availability and deliverables before the quotation is finalised.' },
  ],
  gallery: [],
  areas: [
    { name: 'Lake Pichola and nearby venues', context: 'Lake-view receptions, destination wedding functions and hospitality gatherings; confirm the property’s approved equipment access.' },
    { name: 'Fateh Sagar and surrounding venues', context: 'Resort celebrations, private events and hospitality functions; discuss outdoor setup and weather alternatives where applicable.' },
    { name: 'Hiran Magri', context: 'Banquet celebrations, local corporate events and private gatherings.' },
  ],
  purchaseDescription: 'For wedding planners, destination-production agencies, photographers and hospitality businesses in Udaipur, compare equipment options around transportability, venue access, print or digital workflow and intended event usage. Request a separate purchase quote for your configuration and support requirements.',
  guideSlugs: ['best-photo-booth-ideas-for-luxury-weddings', 'photo-booth-rental-cost-in-india', 'how-to-choose-a-photo-booth-for-corporate-events'],
} satisfies CityExperienceContent
