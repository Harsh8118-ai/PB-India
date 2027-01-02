import type { CityExperienceContent } from '@/types/city-experience'
import { images } from './images'

/** Hyderabad-specific rental editorial. Concept images remain labelled by
 * the shared layout; populate the gallery only with approved event photos. */
export const hyderabadPage = {
  heroHeading: 'Premium Photo Booth Rentals in Hyderabad',
  heroImage: images.galleryCorporate,
  featured: [
    { slug: 'magazine-photo-booth', fit: 'Business galas · Editorial portraits · Grand receptions' },
    { slug: 'dslr-photo-booth', fit: 'Convention delegates · Recognition events · Formal portraits' },
    { slug: 'ai-photo-booth', fit: 'Technology exhibitions · Interactive product launches' },
    { slug: 'mirror-photo-booth', fit: 'Luxury ballroom weddings · Elegant private gatherings' },
  ],
  events: [
    {
      id: 'corporate',
      navLabel: 'Corporate events',
      navDescription: 'Technology and business conferences, convention events, awards and company celebrations.',
      heading: 'Corporate photo booth rentals for Hyderabad conventions and business events',
      description: 'A delegate conference in HITEC City, a company recognition evening in Gachibowli and a client gala in a hotel ballroom each have a different photography brief. For formal delegate portraits and awards, consider a DSLR experience with an agreed visual treatment. An editorial magazine booth can carry the summit identity or company milestone, while a compact print setup can provide a souvenir during a networking interval. Choose operating hours around the actual convention timetable, not just the overall event duration.',
      eventType: 'Corporate conference, convention or awards event',
      recommendations: ['dslr-photo-booth', 'magazine-photo-booth', 'instant-photo-booth', 'mirror-photo-booth'],
      planning: [
        { title: 'Confirm the organiser’s hall guidelines', text: 'Share the hall and allocated space, exhibitor or supplier pass requirements, service access, approved power and any restrictions on installation or photography. Confirm the dismantling schedule with the venue team.' },
        { title: 'Manage delegate flow', text: 'Identify registration peaks, networking breaks, meal periods and evening sessions. Discuss portrait or print capacity around those intervals so participation does not interfere with the conference programme.' },
        { title: 'Align corporate output approvals', text: 'Agree the template, approved logos, intended audience and asset delivery requirements with the communications or event team. Confirm any exclusions for confidential or restricted areas.' },
      ],
    },
    {
      id: 'brand-activations',
      navLabel: 'Brand activations',
      navDescription: 'Product showcases, technology exhibitions, consumer campaigns and sponsored experiences.',
      heading: 'Branded photo booth experiences for Hyderabad launches and exhibitions',
      description: 'For a technology exhibition, a consumer product reveal or a sponsored experience at a business convention, the photographic concept should support the campaign message. Consider an AI portrait experience built around approved creative, a magazine cover with the campaign identity, or a DSLR portrait setup for a consistent photographic look. Printed magnets can be considered when a tangible takeaway is more relevant than immediate social sharing. Confirm the booth and queue fit within the approved event space.',
      eventType: 'Brand activation, product launch or trade exhibition',
      recommendations: ['ai-photo-booth', 'magazine-photo-booth', 'dslr-photo-booth', 'magnet-photo-booth'],
      planning: [
        { title: 'Coordinate the exhibition stand', text: 'Share the stand drawing, sponsored artwork boundaries and adjacent demonstration space. Confirm the permitted footprint, visitor entry and exit, power points and load-in slots with the organiser.' },
        { title: 'Test the proposed digital workflow', text: 'If the format depends on network access, cloud processing or live sharing, agree venue connectivity and any fallback supported by the configuration. Clarify guest consent and approved delivery channels.' },
        { title: 'Confirm campaign deliverables', text: 'Agree the artwork approval process, output quantities, branding restrictions and asset handover. Agencies can discuss white-label presentation and the client-facing brief in advance.' },
      ],
    },
    {
      id: 'weddings',
      navLabel: 'Luxury weddings',
      navDescription: 'Grand convention-hall receptions, heritage-inspired weddings and private family functions.',
      heading: 'Luxury wedding photo booth rentals in Hyderabad',
      description: 'For a grand ballroom reception, a heritage-inspired celebration or an intimate family function, select a booth that works with the wedding design and guest preferences. A personalised magazine cover can celebrate the couple, a mirror booth can complement formal portraits, and a vintage cabin can add character where access and placement allow. Consider printed keepsakes for a smaller gathering or a 360 video experience for a music-led function with suitable clearances. For a nikah or walima reception, discuss the family’s photography and sharing preferences with the planner.',
      eventType: 'Luxury wedding, reception or private family celebration',
      recommendations: ['magazine-photo-booth', 'mirror-photo-booth', 'vintage-photo-booth', 'instant-photo-booth', '360-photo-booth'],
      planning: [
        { title: 'Plan around the wedding functions', text: 'Share separate function timings, guest counts and venue layouts. Agree where the booth belongs relative to the stage, family photography, arrival flow and dining areas.' },
        { title: 'Respect venue and family preferences', text: 'Confirm approved photography locations, privacy and sharing requirements, styling rules and equipment access. Heritage-style interiors or outdoor spaces may require a more compact or sheltered setup.' },
        { title: 'Personalise the celebration keepsake', text: 'Share names, dates and approved wedding stationery. Agree portrait framing, print design and any requested digital handover, with the couple’s or planner’s approval.' },
      ],
      image: images.galleryWedding,
    },
  ],
  pricingIntro: 'The cost of renting a photo booth in Hyderabad depends on the chosen experience, operating periods, creative requirements and the venue. A two-day exhibition with restricted loading slots, a hotel awards evening and a large wedding reception each have different guest-output and production needs. Share the actual event address, programme and preferred experience to discuss a tailored quotation.',
  pricingFactors: [
    { title: 'Programme and visitor volume', text: 'Selected format, event dates, operating sessions, peak delegate or guest participation and the agreed staffing plan.' },
    { title: 'Creative and campaign requirements', text: 'Custom cover artwork, approved company identity, wedding templates, portrait style and any requested interactive configuration.' },
    { title: 'Print or digital outputs', text: 'Expected print quantities, permitted sharing, agreed file-delivery needs and guest participation workflow.' },
    { title: 'Hall and property logistics', text: 'Organiser passes, power, venue loading and breakdown slots, equipment footprint, transport and any relocation between functions.' },
  ],
  principles: [
    { title: 'Convention-ready planning', text: 'Choose the setup around the actual hall, stand or ballroom and coordinate approved access and operating periods with the organiser.' },
    { title: 'A considered brand experience', text: 'Align approved visuals, portrait style and guest output with the company or wedding creative brief.' },
    { title: 'Guest and organiser preferences', text: 'Discuss photography, consent, sharing and workflow requirements before finalising the proposed experience.' },
    { title: 'Clear production scope', text: 'Confirm the location, expected participation, installation requirements, deliverables and availability before agreeing the booking.' },
  ],
  gallery: [],
  areas: [
    { name: 'HITEC City', context: 'Technology conferences, business gatherings and exhibitions; share the organiser’s hall and supplier access instructions.' },
    { name: 'Gachibowli', context: 'Corporate campus events, recognition programmes and company celebrations; confirm building access and photography requirements.' },
    { name: 'Banjara Hills', context: 'Formal hotel events, wedding receptions and premium hospitality; discuss the ballroom layout and loading arrangements.' },
    { name: 'Jubilee Hills', context: 'Lifestyle campaigns, private celebrations and curated brand experiences; confirm the approved installation space.' },
  ],
  purchaseDescription: 'For Hyderabad convention suppliers, event agencies, photographers and studio operators, compare equipment configurations around the expected event mix, transport, desired print or portrait workflow and support requirements. Request a separate equipment purchase quote rather than applying an event rental price to equipment.',
  guideSlugs: ['how-to-choose-a-photo-booth-for-corporate-events', 'photo-booth-rental-cost-in-india', 'best-photo-booth-ideas-for-luxury-weddings'],
} satisfies CityExperienceContent
