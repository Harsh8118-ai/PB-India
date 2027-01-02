import type { CityExperienceContent } from '@/types/city-experience'
import { images } from './images'

/** Bhopal-specific rental editorial. Concept imagery is disclosed by the
 * shared layout; add only genuine, approved photographs to the gallery. */
export const bhopalPage = {
  heroHeading: 'Premium Photo Booth Rentals in Bhopal',
  heroImage: images.galleryCorporate,
  featured: [
    { slug: 'dslr-photo-booth', fit: 'Institutional ceremonies · Conferences · Recognition portraits' },
    { slug: 'magazine-photo-booth', fit: 'Business milestones · Campaign covers · Wedding portraits' },
    { slug: 'mirror-photo-booth', fit: 'Formal hotel receptions · Elegant banquet celebrations' },
    { slug: 'instant-photo-booth', fit: 'Delegate keepsakes · Family functions · Travelling guests' },
  ],
  events: [
    {
      id: 'corporate',
      navLabel: 'Corporate events',
      navDescription: 'Business conferences, public-sector or institutional ceremonies, awards and company celebrations.',
      heading: 'Corporate and institutional photo booth rentals in Bhopal',
      description: 'A corporate meeting in MP Nagar, an institutional recognition ceremony and a formal organisational gala each call for a different photographic experience. A studio-style DSLR booth can serve formal portraits, an editorial magazine cover can reflect an approved event theme or anniversary, and instant prints can give guests a tangible keepsake during a networking interval. For institutional programmes, confirm the approved audience, capture areas and operational requirements with the organiser before deciding on a configuration.',
      eventType: 'Corporate conference, institutional ceremony or awards event',
      recommendations: ['dslr-photo-booth', 'magazine-photo-booth', 'instant-photo-booth', 'mirror-photo-booth'],
      planning: [
        { title: 'Coordinate the official programme', text: 'Share the recognition or conference timetable, delegate arrival periods and permitted portrait sessions. Discuss where the booth can operate without disrupting proceedings or formal photography.' },
        { title: 'Confirm institutional permissions', text: 'Ask the organiser about supplier registration, approved equipment access, photography and sharing permissions, power and the venue representative responsible for the setup.' },
        { title: 'Approve formal portrait output', text: 'Provide the event identity, proposed template, expected audience and required print or digital deliverables. Agree the authorised artwork and media-handover contacts before the event.' },
      ],
    },
    {
      id: 'brand-activations',
      navLabel: 'Brand activations',
      navDescription: 'Retail campaigns, regional business exhibitions, hospitality showcases and sponsored campus events.',
      heading: 'Branded photo booth experiences for Bhopal launches and exhibitions',
      description: 'For a regional product showcase, retail campaign or hotel promotion, the guest photograph should support the campaign story. A magazine cover can carry approved product or sponsor artwork, a DSLR setup can establish a consistent portrait style, and branded magnets can create a portable campaign keepsake. An AI concept can be explored for an interactive exhibition if the technical and guest-sharing requirements are suitable. Choose the setup around the assigned event footprint, audience and desired takeaway.',
      eventType: 'Brand activation, regional exhibition or hospitality campaign',
      recommendations: ['magazine-photo-booth', 'dslr-photo-booth', 'magnet-photo-booth', 'ai-photo-booth'],
      planning: [
        { title: 'Align with the campaign audience', text: 'Supply the approved brand identity, language or artwork preferences, activation purpose and guest output. Confirm the creative approver and any sponsor hierarchy.' },
        { title: 'Use the allocated exhibition space', text: 'Share the stand or retail floor plan, supplier entry instructions, allowed display areas, power and planned operating hours. Keep participation and queues clear of adjacent stalls and entrances.' },
        { title: 'Confirm the visitor workflow', text: 'Agree print quantities, photo permissions, permitted delivery channels and any network-dependent requirements. Event agencies can discuss white-label presentation and client-facing artwork in advance.' },
      ],
    },
    {
      id: 'weddings',
      navLabel: 'Luxury weddings',
      navDescription: 'Lakeside celebrations, garden receptions, heritage-inspired weddings and elegant private functions.',
      heading: 'Luxury wedding photo booth rentals in Bhopal',
      description: 'A reception at a lakeside property, a formal banquet celebration and a family function in a garden each need thoughtful placement. A personalised magazine cover can complement the couple’s wedding stationery, a mirror booth can suit an elegant indoor reception, and a classic vintage cabin can work for a heritage-inspired setting where access and shelter allow. An instant-print or magnet experience may be suitable when visiting relatives want a small keepsake. For outdoor locations, confirm equipment protection and the venue’s safe installation space before choosing the format.',
      eventType: 'Luxury wedding, lakeside reception or private celebration',
      recommendations: ['magazine-photo-booth', 'mirror-photo-booth', 'vintage-photo-booth', 'instant-photo-booth', 'magnet-photo-booth'],
      planning: [
        { title: 'Plan around the reception layout', text: 'Share the planner’s venue plan, guest arrivals and movement between the stage, dining and portrait areas. Choose a position that accommodates the booth and guest participation.' },
        { title: 'Prepare a protected lakeside position', text: 'For a garden or exposed waterfront setting, agree a dry, sheltered and level position, suitable power, approved wind or rain contingency and equipment access with the venue.' },
        { title: 'Personalise keepsakes for visiting family', text: 'Provide the couple’s names, dates, approved print design and preferred guest output. Agree the function schedule, print volume and digital delivery requirements with the planner.' },
      ],
      image: images.galleryGarden,
    },
  ],
  pricingIntro: 'The cost of a photo booth rental in Bhopal depends on the selected experience, guest programme, requested creative and venue requirements. An institutional portrait session, a sponsored exhibition and a lakeside wedding reception each have distinct operating windows, outputs and installation conditions. Share the exact property, dates, guest participation and preferred booth for a personalised rental quote.',
  pricingFactors: [
    { title: 'Programme and operating windows', text: 'The chosen format, scheduled event periods, guest participation and any separate functions or requested operating changes.' },
    { title: 'Approved artwork and visual treatment', text: 'Company or institution identity, campaign templates, wedding personalisation, covers and portrait treatment.' },
    { title: 'Keepsake and delivery requirements', text: 'Expected print or digital output, peak guest participation, agreed staffing scope and any requested media handover.' },
    { title: 'Venue and transport arrangements', text: 'Approved supplier access, loading point, equipment footprint, protected placement, transport and any agreed relocation.' },
  ],
  principles: [
    { title: 'Considered event presentation', text: 'Choose a photographic format suited to the ceremony, campaign or celebration rather than adding a generic rental installation.' },
    { title: 'Organiser-approved execution', text: 'Agree the event identity, venue permissions, guest participation and applicable photography or sharing requirements.' },
    { title: 'Keepsakes matched to the audience', text: 'Select an editorial portrait, print or interactive output around the actual event purpose and guest programme.' },
    { title: 'Venue-aware planning', text: 'Confirm the precise location, operating dates, access, weather contingency and agreed deliverables before finalising the quotation.' },
  ],
  gallery: [],
  areas: [
    { name: 'MP Nagar', context: 'Business conferences, client gatherings, regional product showcases and corporate hospitality; confirm the organiser’s venue and supplier requirements.' },
    { name: 'Arera Colony', context: 'Private functions, lifestyle campaigns and formal receptions; discuss the event property, approved installation area and guest circulation.' },
    { name: 'Kolar Road', context: 'Banquet weddings, garden celebrations and family gatherings; share the exact property and loading arrangements.' },
    { name: 'Shahpura', context: 'Hospitality events, private functions and lakeside or garden-inspired celebrations; confirm safe sheltered placement with the venue.' },
  ],
  purchaseDescription: 'For Bhopal event agencies, hospitality suppliers, photographers and booth operators, compare equipment based on intended event use, transport and storage, portrait or print workflow and support needs. Request a separate equipment purchase quotation rather than using event rental prices.',
  guideSlugs: ['how-to-choose-a-photo-booth-for-corporate-events', 'photo-booth-rental-cost-in-india', 'best-photo-booth-ideas-for-luxury-weddings'],
} satisfies CityExperienceContent
