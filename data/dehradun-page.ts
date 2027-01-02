import type { CityExperienceContent } from '@/types/city-experience'
import { images } from './images'

/** Dehradun-specific destination and institutional event editorial. Concept
 * media is disclosed; add only genuine, approved event photos to the gallery. */
export const dehradunPage = {
  heroHeading: 'Premium Photo Booth Rentals in Dehradun',
  heroImage: images.galleryWedding,
  featured: [
    { slug: 'magazine-photo-booth', fit: 'Resort receptions · Personalised destination wedding covers' },
    { slug: 'mirror-photo-booth', fit: 'Indoor ballrooms · Elegant guest portraits' },
    { slug: 'instant-photo-booth', fit: 'Welcome dinners · Travelling guests · Print keepsakes' },
    { slug: 'dslr-photo-booth', fit: 'Leadership retreats · Recognition events · Formal portraits' },
  ],
  events: [
    {
      id: 'weddings',
      navLabel: 'Luxury weddings',
      navDescription: 'Doon Valley weddings, resort receptions, garden celebrations and private functions.',
      heading: 'Luxury destination wedding photo booth rentals in Dehradun',
      description: 'For a destination wedding in the Doon Valley, a garden reception along Mussoorie Road or a formal resort ballroom celebration, choose a photographic experience that complements the surroundings. A personalised magazine cover can echo the couple’s invitation design, a mirror booth can create an elegant indoor portrait, and a compact instant-print station can provide travelling guests with a portable keepsake. A vintage cabin or 360 video experience can be considered only where the venue offers suitable access, weather protection and safe operating space.',
      eventType: 'Destination wedding, resort reception or private celebration',
      recommendations: ['magazine-photo-booth', 'mirror-photo-booth', 'instant-photo-booth', 'vintage-photo-booth', '360-photo-booth'],
      planning: [
        { title: 'Discuss the destination itinerary', text: 'Share the welcome dinner, mehendi, sangeet and reception schedule with the precise property or lawn for each function. Decide which dates need prints, portraits or video and confirm whether equipment moves are practical.' },
        { title: 'Plan for hillside access and weather', text: 'Confirm the venue-approved approach road, unloading point, steps or lifts, clearance and protected level installation position. Agree a covered alternative and safe power if the outdoor space becomes unsuitable.' },
        { title: 'Design keepsakes for travelling guests', text: 'Provide approved names, dates, stationery and output preferences. Discuss print quantities or digital delivery and agree how guests will receive their keepsakes across the booked functions.' },
      ],
      image: images.galleryGarden,
    },
    {
      id: 'corporate',
      navLabel: 'Corporate events',
      navDescription: 'Resort offsites, leadership retreats, institutional ceremonies and recognition events.',
      heading: 'Corporate retreat and institutional photo booth rentals in Dehradun',
      description: 'A resort leadership offsite, an institutional recognition ceremony and a company gala in Dehradun require different photography briefs. Consider studio-style DSLR portraits for formal awards, a magazine cover for an approved retreat identity, or an instant-print experience for a welcome evening or delegate keepsake. For a school or academic programme, confirm organiser-approved photography and participation requirements before selecting the experience. Align the operating slots with the actual programme rather than assuming every session needs a booth.',
      eventType: 'Corporate retreat, leadership offsite or institutional event',
      recommendations: ['dslr-photo-booth', 'magazine-photo-booth', 'instant-photo-booth', 'strip-photo-booth'],
      planning: [
        { title: 'Fit the retreat and ceremony programme', text: 'Share arrival periods, team activities, recognition sessions and networking or dinner windows. Decide when guest portraits or keepsakes will be most useful.' },
        { title: 'Confirm institutional permissions', text: 'For campus or school events, discuss approved capture areas, organiser permissions, participation and sharing rules, venue access and the expected group size.' },
        { title: 'Coordinate the offsite production', text: 'Share the exact resort, producer contact, loading and travel instructions, available power and the agreed portrait or print output. Confirm scope and availability for the specific date and property.' },
      ],
    },
    {
      id: 'brand-activations',
      navLabel: 'Brand activations',
      navDescription: 'Hospitality campaigns, lifestyle launches, sponsored exhibitions and institutional showcases.',
      heading: 'Branded photo booth experiences for Dehradun hospitality and lifestyle campaigns',
      description: 'For a resort promotion, a lifestyle product preview or a sponsored institutional showcase, design the booth around the campaign’s creative direction and expected visitor flow. An editorial magazine cover can carry an approved campaign identity, a DSLR portrait can provide a consistent photographic look, and printed magnets can offer a portable souvenir. AI or live-sharing concepts can be explored when the property has the required connectivity, approved creative and a suitable participation workflow.',
      eventType: 'Brand activation, hospitality campaign or sponsored showcase',
      recommendations: ['magazine-photo-booth', 'dslr-photo-booth', 'magnet-photo-booth', 'ai-photo-booth'],
      planning: [
        { title: 'Agree the hospitality or campaign identity', text: 'Provide the approved logo, campaign artwork, visual style, guest audience and output requirements. Confirm the authorised person for creative approval.' },
        { title: 'Choose a practical installation location', text: 'For resort terraces, outdoor hospitality spaces or campus venues, confirm organiser permissions, access, protected and level placement, power and visitor-flow arrangements.' },
        { title: 'Check digital delivery at the property', text: 'Discuss venue connectivity, approved group participation and sharing, print quantities, file handover and any supported fallback. Agencies can raise white-label and client-facing branding requirements.' },
      ],
    },
  ],
  pricingIntro: 'The cost of renting a photo booth in Dehradun depends on the selected format, event schedule, destination access and guest output. An indoor hotel reception, a resort wedding with several functions and an institutional programme may each require different transport, setup or operating arrangements. Share the precise property, dates and preferred experience for a tailored quote.',
  pricingFactors: [
    { title: 'Functions and operating periods', text: 'Selected booth, scheduled events, requested duration, audience size and separate functions or locations.' },
    { title: 'Destination access and weather arrangements', text: 'Approved unloading point, vehicle approach, steps or service access, protected placement, transport and any agreed relocation.' },
    { title: 'Print and digital guest output', text: 'Expected participation, print quantities, portrait or video deliverables and any supported sharing or file-delivery requirements.' },
    { title: 'Wedding or campaign production', text: 'Approved personalisation, institution or brand artwork, cover and print designs and agreed configuration changes.' },
  ],
  principles: [
    { title: 'Destination-conscious installation', text: 'Choose the experience around the actual resort, hotel or institution’s access, protected space and event programme.' },
    { title: 'Meaningful guest keepsakes', text: 'Match the portrait or print experience to the wedding functions, visiting delegates or institutional audience.' },
    { title: 'Approved participation and presentation', text: 'Discuss the planner’s creative brief, organiser permissions, guest sharing and the requested output before confirmation.' },
    { title: 'Clear logistics and deliverables', text: 'Agree property access, dates, operating scope and availability instead of assuming a standard setup fits every hill-side venue.' },
  ],
  gallery: [],
  areas: [
    { name: 'Rajpur Road', context: 'Hotel receptions, business gatherings, lifestyle launches and private celebrations; share the approved event position and loading route.' },
    { name: 'Mussoorie Road', context: 'Resort weddings and destination celebrations; confirm the precise property, vehicle approach, sheltered placement and unloading arrangements.' },
    { name: 'Sahastradhara Road', context: 'Garden receptions, private functions and hospitality events; discuss weather contingency, equipment access and power.' },
    { name: 'Clement Town', context: 'Institutional gatherings, family celebrations and sponsored events; confirm organiser permissions and event logistics.' },
  ],
  purchaseDescription: 'For Dehradun wedding or resort event producers, studio operators and photographers, compare equipment around transportability, expected venue access, protected installation, print or digital workflow and support requirements. Request a separate equipment purchase quote rather than using event rental pricing.',
  guideSlugs: ['best-photo-booth-ideas-for-luxury-weddings', 'photo-booth-rental-cost-in-india', 'how-to-choose-a-photo-booth-for-corporate-events'],
} satisfies CityExperienceContent
