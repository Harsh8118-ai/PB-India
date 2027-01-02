import type { CityExperienceContent } from '@/types/city-experience'
import { images } from './images'

/** Chandigarh and Tricity rental editorial. Concept imagery is disclosed by
 * the shared layout. Add genuine, approved event photography to the gallery. */
export const chandigarhPage = {
  heroHeading: 'Premium Photo Booth Rentals in Chandigarh',
  heroImage: images.galleryCorporate,
  featured: [
    { slug: 'magazine-photo-booth', fit: 'Corporate galas · Branded portraits · Wedding covers' },
    { slug: 'dslr-photo-booth', fit: 'Business gatherings · Awards · Formal guest portraits' },
    { slug: 'mirror-photo-booth', fit: 'Luxury banquet receptions · Elegant private functions' },
    { slug: '360-photo-booth', fit: 'Sangeet · Company celebrations · Cocktail evenings' },
  ],
  events: [
    {
      id: 'corporate',
      navLabel: 'Corporate events',
      navDescription: 'Tricity client events, technology companies, business conferences and team celebrations.',
      heading: 'Corporate photo booth rentals in Chandigarh and the Tricity',
      description: 'A client dinner in central Chandigarh, a company programme in Mohali and a business gathering in Panchkula each require a different guest experience. A DSLR booth can create polished portraits for recognition events, while an editorial magazine cover can reflect an approved company milestone or gala theme. An instant-print station can offer guests a tangible keepsake during networking or a team activity. Confirm which location, event session and guest output the booth should serve before deciding on the format.',
      eventType: 'Corporate event, conference or company celebration',
      recommendations: ['dslr-photo-booth', 'magazine-photo-booth', 'instant-photo-booth', 'mirror-photo-booth'],
      planning: [
        { title: 'Plan around the business programme', text: 'Share the meeting timetable, employee activities, award segments and client dinner schedule. Identify the windows for guest portraits or keepsakes.' },
        { title: 'Confirm the Tricity event property', text: 'Provide the exact office, hotel or banquet address, including whether the event is in Chandigarh, Mohali or Panchkula. Discuss supplier access, loading times, space and permitted photography.' },
        { title: 'Agree the corporate identity', text: 'Share the approved logos, gala design, template preferences and requested delivery arrangements. Identify the artwork approver and any company restrictions on guest sharing.' },
      ],
    },
    {
      id: 'brand-activations',
      navLabel: 'Brand activations',
      navDescription: 'Retail launches, lifestyle showcases, exhibitions and sponsored campus events.',
      heading: 'Branded photo booth experiences for Chandigarh launches and retail campaigns',
      description: 'For a retail launch around Sector 17, a lifestyle campaign, an exhibition or a sponsored college event, the photographic experience should support the campaign’s creative direction. An editorial magazine cover can carry approved brand or sponsor artwork, an AI portrait concept can offer an interactive campaign where the technology is appropriate, and branded magnets can provide a portable souvenir. Match the setup to the permitted space and visitor programme, especially when a campaign shares a venue with other activities.',
      eventType: 'Brand activation, retail launch or sponsored campus event',
      recommendations: ['magazine-photo-booth', 'ai-photo-booth', 'magnet-photo-booth', 'dslr-photo-booth'],
      planning: [
        { title: 'Define the campaign output', text: 'Share the target audience, approved sponsor identity, campaign artwork and price or product messaging where applicable. Agree portrait framing and any copy before production.' },
        { title: 'Fit the retail or campus placement', text: 'Confirm organiser permission, allocated floor area, access, safe power and allowed operating periods. Keep the guest queue separate from storefront entrances, aisles or campus activity areas.' },
        { title: 'Agree media and agency requirements', text: 'Discuss permitted guest participation and sharing, print or digital delivery and any connectivity needed for processing. Agencies can raise white-label and client-facing branding requirements before confirmation.' },
      ],
    },
    {
      id: 'weddings',
      navLabel: 'Luxury weddings',
      navDescription: 'Punjabi wedding celebrations, sangeet, elegant receptions and farmhouse functions.',
      heading: 'Luxury wedding photo booth rentals across Chandigarh and the Tricity',
      description: 'A music-led sangeet, a formal hotel reception and a family celebration at a farmhouse call for different experiences. Consider a magazine cover with the couple’s names or invitation aesthetic, a mirror booth for elegant reception portraits, or a vintage cabin for a styled venue with suitable access. A 360 video booth can suit a sangeet where there is a dedicated level installation area and sufficient clearances. For smaller functions, instant or strip prints can create a tangible keepsake without requiring a large installation.',
      eventType: 'Luxury wedding, sangeet or private family celebration',
      recommendations: ['magazine-photo-booth', 'mirror-photo-booth', '360-photo-booth', 'vintage-photo-booth', 'instant-photo-booth'],
      planning: [
        { title: 'Match the celebrations to the functions', text: 'Share mehendi, sangeet and reception timings, guest counts and each function’s venue. Discuss which dates need portraits, printed keepsakes or video and whether equipment relocation is practical.' },
        { title: 'Coordinate banquet and farmhouse access', text: 'Share the venue layout, guest circulation and service route. For an outdoor farmhouse or lawn, confirm level protected placement, reliable power, equipment access and a weather contingency.' },
        { title: 'Personalise the reception keepsake', text: 'Agree names, dates, approved artwork, output type and any family-photo preferences with the wedding planner. Confirm operating windows around stage portraits, dancing and dining.' },
      ],
      image: images.galleryWedding,
    },
  ],
  pricingIntro: 'The cost of renting a photo booth in Chandigarh depends on the selected experience, booked operating periods, guest output and location. A company awards dinner in central Chandigarh, a retail campaign in the Tricity and a wedding across several venues can require different production and transport arrangements. Share the exact property addresses, dates, programme and preferred format for a tailored rental quote.',
  pricingFactors: [
    { title: 'Event programme and format', text: 'Chosen experience, operating hours, expected participation peaks, separate event functions and any requested configuration changes.' },
    { title: 'Campaign or wedding creative', text: 'Approved branding, personalisation, editorial covers, print templates and any requested digital output or sharing workflow.' },
    { title: 'Guest participation and deliverables', text: 'Guest count, print quantity, portrait or video deliverables and the staffing or operating requirements agreed for the event.' },
    { title: 'Tricity venue arrangements', text: 'Exact venue addresses, loading access, transport, approved installation conditions, operating windows and any agreed relocation between properties.' },
  ],
  principles: [
    { title: 'One brief, precise venue details', text: 'Plan the experience for the requested Chandigarh, Mohali or Panchkula property rather than assuming every Tricity venue has the same access and installation requirements.' },
    { title: 'Creative aligned with the occasion', text: 'Discuss the approved company identity, campaign direction or wedding design and match the proposed portrait or keepsake to it.' },
    { title: 'Guest flow across the programme', text: 'Choose the operating periods and format around networking breaks, performance periods, reception arrivals or the family-function schedule.' },
    { title: 'Clear production commitments', text: 'Confirm location, availability, approved artwork, event requirements and deliverables before finalising the quotation.' },
  ],
  gallery: [],
  areas: [
    { name: 'Sector 17', context: 'Retail promotions, business gatherings and lifestyle campaigns; confirm the permitted event space and visitor-flow plan.' },
    { name: 'Sector 35', context: 'Hotel receptions, corporate dinners and private celebrations; discuss banquet access and scheduled operating intervals.' },
    { name: 'Mohali', context: 'Technology-company events, campus campaigns, business gatherings and wedding venues; share the exact property for availability and logistics.' },
    { name: 'Panchkula', context: 'Corporate hospitality, banquet receptions and private family functions; confirm the venue and loading arrangements before booking.' },
  ],
  purchaseDescription: 'For Chandigarh and Tricity event producers, studio owners, photographers and booth operators, compare equipment around the intended event mix, transport, storage, print or digital workflow and support requirements. Equipment purchase enquiries are separate from event rentals.',
  guideSlugs: ['how-to-choose-a-photo-booth-for-corporate-events', 'photo-booth-rental-cost-in-india', 'best-photo-booth-ideas-for-luxury-weddings'],
} satisfies CityExperienceContent
