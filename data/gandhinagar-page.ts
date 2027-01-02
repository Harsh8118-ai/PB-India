import type { CityExperienceContent } from '@/types/city-experience'
import { images } from './images'

/** Gandhinagar-specific rental editorial. Concept media is disclosed by the
 * shared layout; add only genuine, approved event photographs to the gallery. */
export const gandhinagarPage = {
  heroHeading: 'Premium Photo Booth Rentals in Gandhinagar',
  heroImage: images.galleryCorporate,
  featured: [
    { slug: 'dslr-photo-booth', fit: 'Delegate portraits · Institutional ceremonies · Business forums' },
    { slug: 'magazine-photo-booth', fit: 'Summit identities · Leadership events · Personalised receptions' },
    { slug: 'magnet-photo-booth', fit: 'Trade exhibitions · Sponsored visitor keepsakes' },
    { slug: 'mirror-photo-booth', fit: 'Formal banquet receptions · Private celebrations' },
  ],
  events: [
    {
      id: 'corporate',
      navLabel: 'Corporate events',
      navDescription: 'Financial-services gatherings, business summits, delegate conferences and institutional ceremonies.',
      heading: 'Corporate and institutional photo booth rentals in Gandhinagar',
      description: 'A financial-services gathering in GIFT City, a business summit and an institutional recognition ceremony each call for a considered visual approach. A DSLR portrait station can suit formal delegate photographs or a recognition programme; an editorial magazine cover can incorporate an approved summit theme; and a compact instant-print experience can offer delegates a keepsake during an allotted networking period. Establish which guests should participate, when the booth should operate and which photography or branding rules apply before selecting the configuration.',
      eventType: 'Corporate summit, financial-services event or institutional ceremony',
      recommendations: ['dslr-photo-booth', 'magazine-photo-booth', 'instant-photo-booth', 'mirror-photo-booth'],
      planning: [
        { title: 'Work within the event protocol', text: 'Share the agenda, approved photographer or supplier requirements, permitted capture areas, access arrangements and operating slots. Let the organiser confirm any restrictions on institutional or delegate photography.' },
        { title: 'Align with the delegate experience', text: 'Discuss whether the intended output is a formal portrait, a conference keepsake or a recognition-themed cover. Estimate guest participation during registration, networking and reception intervals.' },
        { title: 'Confirm approval and handover', text: 'Identify the person authorised to approve event identities, templates and output. Agree any restricted sharing channels and the final asset handover with the organiser.' },
      ],
    },
    {
      id: 'brand-activations',
      navLabel: 'Brand activations',
      navDescription: 'Trade exhibitions, sponsored pavilions, innovation showcases and business launches.',
      heading: 'Exhibition and brand-activation photo booth rentals in Gandhinagar',
      description: 'For an exhibitor pavilion, innovation showcase or sponsored visitor experience, a photo booth can be designed around a defined campaign objective. A branded magazine cover can reflect the exhibitor identity, an AI concept can offer a creative interaction where processing and network requirements are appropriate, and a magnet or instant print can create a takeaway. At a multi-day exhibition, the proposed guest workflow should fit the stand design, organiser-approved footprint and operating hours across the complete event.',
      eventType: 'Trade exhibition, sponsored pavilion or innovation showcase',
      recommendations: ['magnet-photo-booth', 'magazine-photo-booth', 'ai-photo-booth', 'dslr-photo-booth'],
      planning: [
        { title: 'Fit the exhibitor allocation', text: 'Provide the stand dimensions, agreed visitor circulation, permitted signage and approved electrical or network arrangements. Discuss load-in, replenishment and breakdown with the event organiser.' },
        { title: 'Plan the multi-day workflow', text: 'Share daily opening hours, expected visitor peaks and the requested print or digital output. Confirm any creative changes, consumables and operating scope across the dates.' },
        { title: 'Approve sponsor and agency output', text: 'Supply approved logo positions, sponsor hierarchy and artwork. Discuss guest consent, permitted delivery and client-facing or white-label presentation where requested.' },
      ],
    },
    {
      id: 'weddings',
      navLabel: 'Luxury weddings',
      navDescription: 'Banquet receptions, garden venues, formal wedding functions and private family gatherings.',
      heading: 'Premium wedding photo booth rentals in Gandhinagar',
      description: 'For a formal banquet reception, a garden celebration or a family function across the Gandhinagar and Ahmedabad area, choose a guest portrait experience based on the actual venue and design. A mirror booth can fit an elegant reception; a magazine cover can incorporate the couple’s approved wedding artwork; and a vintage cabin can complement a styled setting if space and access allow. A compact print station can suit a smaller family gathering. Discuss the desired guest keepsake and the function timetable before confirming the format.',
      eventType: 'Luxury wedding, banquet reception or family celebration',
      recommendations: ['mirror-photo-booth', 'magazine-photo-booth', 'vintage-photo-booth', 'instant-photo-booth'],
      planning: [
        { title: 'Coordinate the venue layout', text: 'Share the actual banquet or garden plan, guest routes and the wedding programme. Select a location that does not interfere with reception, dining or family photography areas.' },
        { title: 'Plan for separate properties', text: 'If functions are in different sectors or across Ahmedabad and Gandhinagar, supply each address and operating window. Discuss transport, access and any relocation before confirming the booking.' },
        { title: 'Agree the wedding presentation', text: 'Provide names, stationery references and approved output artwork. Confirm the selected print or digital format, family photography preferences and any protected outdoor placement.' },
      ],
      image: images.galleryGarden,
    },
  ],
  pricingIntro: 'The cost of a photo booth rental in Gandhinagar reflects the experience, delegate or guest programme, venue requirements and the agreed output. A short leadership reception, a multi-day exhibition and a banquet wedding have different installation windows, operating schedules and creative needs. Share the exact property or hall, dates, audience and preferred booth for a tailored quote.',
  pricingFactors: [
    { title: 'Programme and event dates', text: 'Selected format, scheduled delegate or guest activity windows, daily operating periods and any separate functions.' },
    { title: 'Event identity and output', text: 'Approved summit or sponsor artwork, wedding personalisation, print templates, portrait treatment and digital delivery requirements.' },
    { title: 'Visitor flow and production scope', text: 'Expected participation during break periods or exhibition hours, print quantity, staffing and any requested configuration changes.' },
    { title: 'Venue and supplier arrangements', text: 'Allocated stand or room footprint, approved loading and breakdown, required permissions, transport and any agreed relocation.' },
  ],
  principles: [
    { title: 'Protocol-aware coordination', text: 'Confirm the organiser’s permitted photography areas, guest participation arrangements and supplier instructions before finalising the proposed setup.' },
    { title: 'A deliberate delegate experience', text: 'Choose a formal portrait, editorial photograph or exhibition keepsake based on the audience and event purpose.' },
    { title: 'Approved visual identity', text: 'Plan output artwork, sponsor hierarchy and presentation around the authorised event brief and guest-sharing preferences.' },
    { title: 'Clear exhibition or reception scope', text: 'Agree dates, operating periods, footprint, deliverables and logistics for the specific venue rather than assuming a standard configuration.' },
  ],
  gallery: [],
  areas: [
    { name: 'GIFT City', context: 'Financial-services events, business gatherings and corporate hospitality; confirm host-property requirements and guest photography permissions.' },
    { name: 'Infocity', context: 'Company gatherings, innovation showcases and technology-related activations; share the actual property and approved supplier access.' },
    { name: 'Sector 11', context: 'Institutional functions, business meetings and private events; coordinate approved placement and operating timings with the organiser.' },
    { name: 'Kudasan', context: 'Wedding receptions, family celebrations and private gatherings; discuss access, guest circulation and the proposed indoor or sheltered position.' },
  ],
  purchaseDescription: 'For Gandhinagar exhibition contractors, agencies, photographers and commercial booth operators, compare equipment configurations around delegate portraits, branded keepsakes, intended event duration, transport and support requirements. Request a separate equipment purchase quote rather than applying event rental rates to equipment.',
  guideSlugs: ['how-to-choose-a-photo-booth-for-corporate-events', 'photo-booth-rental-cost-in-india', 'best-photo-booth-ideas-for-luxury-weddings'],
} satisfies CityExperienceContent
