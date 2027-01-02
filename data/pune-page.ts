import type { CityExperienceContent } from '@/types/city-experience'
import { images } from './images'

/** Pune-specific rental editorial. Existing concept imagery is disclosed.
 * Add approved, genuine event photographs to the gallery when available. */
export const punePage = {
  heroHeading: 'Premium Photo Booth Rentals in Pune',
  heroImage: images.galleryCorporate,
  featured: [
    { slug: 'magazine-photo-booth', fit: 'Company celebrations · Editorial wedding portraits' },
    { slug: 'ai-photo-booth', fit: 'Technology showcases · Interactive brand campaigns' },
    { slug: 'dslr-photo-booth', fit: 'Recognition events · Dealer meets · Delegate portraits' },
    { slug: 'mirror-photo-booth', fit: 'Formal receptions · Resort celebrations' },
  ],
  events: [
    {
      id: 'corporate',
      navLabel: 'Corporate events',
      navDescription: 'IT park celebrations, manufacturing conferences, leadership offsites and awards.',
      heading: 'Corporate photo booth rentals for Pune companies and offsites',
      description: 'A technology team’s annual day in Hinjewadi, a manufacturer’s dealer meet and a leadership gathering at a resort each call for a different guest experience. A studio-style DSLR portrait station can suit awards or introductions, while a personalised magazine cover can reflect a company milestone or team theme. For an employee celebration with short activity windows between sessions, discuss an instant-print or strip experience and capacity suited to the programme.',
      eventType: 'Corporate event, annual day or team offsite',
      recommendations: ['magazine-photo-booth', 'dslr-photo-booth', 'instant-photo-booth', 'strip-photo-booth'],
      planning: [
        { title: 'Match the workplace programme', text: 'Share the event schedule, expected participants and the time available between sessions or during the celebration. Plan the booth around the group size and desired output.' },
        { title: 'Confirm office and industrial-site rules', text: 'Coordinate guest and equipment entry with the organiser. Ask about vendor registration, authorised photography areas, safety requirements, permitted equipment and any restrictions on capturing or sharing images.' },
        { title: 'Define offsite logistics', text: 'For a resort or a venue outside central Pune, supply the exact property, travel and loading arrangements, power availability, setup window and the programme for the day.' },
      ],
    },
    {
      id: 'brand-activations',
      navLabel: 'Brand activations',
      navDescription: 'Technology launches, dealer exhibitions, campus sponsorships and retail experiences.',
      heading: 'Interactive photo booth experiences for Pune brand activations',
      description: 'For a technology demonstration, an automotive or manufacturing showcase, a retail activation or a sponsored campus festival, choose a photographic experience that supports the campaign. An AI portrait concept can be discussed for an interactive theme, a magazine cover can carry approved product or sponsor artwork, and a printed photograph or magnet can offer a takeaway. When multiple sessions or groups share an exhibition space, keep participation and the surrounding demonstration area separate.',
      eventType: 'Brand activation, product showcase or sponsored event',
      recommendations: ['ai-photo-booth', 'magazine-photo-booth', 'magnet-photo-booth', 'dslr-photo-booth'],
      planning: [
        { title: 'Build around the campaign', text: 'Share the target audience, approved asset pack, product messaging and creative references. Agree whether the desired output is a portrait, personalised illustration or branded keepsake.' },
        { title: 'Plan for participation peaks', text: 'For exhibition breaks, retail promotions or campus sessions, share expected footfall by time window. Consider the footprint, session duration and required print capacity with the organiser.' },
        { title: 'Agree technical and agency requirements', text: 'Confirm usable network access where processing or sharing depends on it, permitted data handling and output approvals. Discuss agency-led or white-label presentation separately before booking.' },
      ],
    },
    {
      id: 'weddings',
      navLabel: 'Luxury weddings',
      navDescription: 'Garden receptions, hotel celebrations, resort weddings and intimate functions.',
      heading: 'Luxury wedding photo booth rentals in Pune',
      description: 'A garden wedding, an evening hotel reception and a resort celebration near Pune need different approaches to lighting, guest movement and equipment placement. A mirror booth can complement a formal reception, a magazine cover can carry the couple’s names and wedding aesthetic, and a vintage cabin can suit a garden-inspired setting with a protected position and adequate access. For a smaller mehendi or family gathering, consider a portable printed keepsake instead of a larger installation.',
      eventType: 'Luxury wedding, resort reception or private celebration',
      recommendations: ['mirror-photo-booth', 'magazine-photo-booth', 'vintage-photo-booth', 'instant-photo-booth'],
      planning: [
        { title: 'Plan for different function spaces', text: 'Share the mehendi, sangeet and reception timings, including any separate lawns, banquet rooms or properties. Decide which functions require the booth and whether relocation is practical.' },
        { title: 'Prepare the garden or resort location', text: 'Confirm safe vehicle access, a dry level installation area, suitable power, shelter and a rain contingency. For remote or hillside properties, discuss unloading and equipment movement in advance.' },
        { title: 'Coordinate the wedding artwork', text: 'Share approved stationery, names, dates and décor references. Discuss personalised covers or print designs and the guest output you want for each booked function.' },
      ],
      image: images.galleryGarden,
    },
  ],
  pricingIntro: 'The cost of a photo booth rental in Pune depends on the chosen experience and how it fits your event. A company annual day across employee activity windows, a sponsored exhibition and a resort wedding with several functions have different timing, output and logistics requirements. Share the exact venue, dates, expected participation and preferred booth to discuss a tailored event price.',
  pricingFactors: [
    { title: 'Programme length and session demand', text: 'The selected format, agreed operating window, group size, activity breaks and any separate event sessions or functions.' },
    { title: 'Custom production and creative', text: 'Approved team or campaign artwork, wedding covers, templates, configuration and requested brand treatment.' },
    { title: 'Print and digital deliverables', text: 'Expected print volumes, digital or video output, sharing requirements and the staffing arrangements agreed for the event.' },
    { title: 'Campus, office or resort access', text: 'Travel, vendor permissions, loading routes, separate venues, installation constraints and the exact event location.' },
  ],
  principles: [
    { title: 'A format matched to the programme', text: 'Consider formal delegate portraits, team keepsakes or interactive campaigns according to the objective, not just the size of the occasion.' },
    { title: 'Brand-aligned creative', text: 'Discuss company identity, campaign artwork or wedding design before finalising the experience and guest output.' },
    { title: 'Venue-aware execution', text: 'Confirm equipment access, usable space and organiser requirements for a technology campus, industrial venue, hotel or resort.' },
    { title: 'Clear logistics and deliverables', text: 'Agree event availability, operating schedule, expected output and any requested agency-facing presentation before confirming the quotation.' },
  ],
  gallery: [],
  areas: [
    { name: 'Hinjewadi', context: 'IT park celebrations, team activities and company events; confirm vendor entry and workplace photography rules.' },
    { name: 'Baner', context: 'Business gatherings, product showcases and private functions; discuss the host space and loading requirements.' },
    { name: 'Viman Nagar', context: 'Hospitality events, branded campaigns and institutional functions; share venue guidelines and event timings.' },
    { name: 'Koregaon Park', context: 'Wedding receptions, lifestyle events and private celebrations; confirm the approved indoor or garden placement.' },
  ],
  purchaseDescription: 'For Pune event producers, studio owners, photographers and entrepreneurs, compare photo booth equipment around the types of events you serve, transport and storage needs, printing or digital workflows and the support you require. Discuss an equipment purchase configuration separately from rental services.',
  guideSlugs: ['how-to-choose-a-photo-booth-for-corporate-events', 'photo-booth-rental-cost-in-india', 'best-photo-booth-ideas-for-luxury-weddings'],
} satisfies CityExperienceContent
