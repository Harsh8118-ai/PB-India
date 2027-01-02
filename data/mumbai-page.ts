import type { CityExperienceContent } from '@/types/city-experience'
import { images } from './images'

/** Mumbai-specific rental editorial. Concept media is disclosed by the shared
 * layout; add only approved, genuine event photography to the gallery. */
export const mumbaiPage = {
  heroHeading: 'Premium Photo Booth Rentals in Mumbai',
  heroImage: images.pMagazine,
  featured: [
    { slug: 'magazine-photo-booth', fit: 'Media launches · Fashion events · Gala covers' },
    { slug: 'dslr-photo-booth', fit: 'Executive portraits · Conferences · Awards nights' },
    { slug: 'mirror-photo-booth', fit: 'Hotel ballroom receptions · Cocktail evenings' },
    { slug: 'ai-photo-booth', fit: 'Interactive campaigns · Product reveals · Exhibitions' },
  ],
  events: [
    {
      id: 'corporate',
      navLabel: 'Corporate events',
      navDescription: 'Business conferences, client hospitality, award nights and employee celebrations.',
      heading: 'Corporate photo booth rentals in Mumbai',
      description: 'From a delegate conference in BKC to a client dinner in South Mumbai, an event’s programme should determine how guests use the booth. Studio-style DSLR portraits can suit formal business gatherings, magazine covers can carry an awards theme, and a compact print station can work well when networking breaks are short. Match the output, guest throughput and installation window to the event rather than treating the booth as a stand-alone attraction.',
      eventType: 'Corporate event, conference or awards night',
      recommendations: ['dslr-photo-booth', 'magazine-photo-booth', 'instant-photo-booth', 'strip-photo-booth'],
      planning: [
        { title: 'Plan around the run of show', text: 'Share delegate arrivals, networking breaks, award timings and any photography restrictions. Identify peak demand periods so that the operating plan fits the schedule.' },
        { title: 'Clear building and hotel access', text: 'Ask the organiser for exhibitor passes, service-lift measurements and reserved loading slots. Confirm the route from the loading point to the stand or ballroom.' },
        { title: 'Agree corporate deliverables', text: 'Specify approved templates, portrait or print output, audience size and any requested asset handover. Confirm the scope with the agency or corporate purchasing contact.' },
      ],
      image: images.galleryCorporate,
    },
    {
      id: 'brand-activations',
      navLabel: 'Brand activations',
      navDescription: 'Media launches, fashion and beauty campaigns, retail experiences and exhibitions.',
      heading: 'Branded photo booth experiences for Mumbai launches and exhibitions',
      description: 'For a fashion preview, beauty launch or trade-show stand, the experience needs to reflect the campaign’s visual direction. An editorial magazine installation can give guests a cover-style portrait; a DSLR setup can create a controlled photographic look; and an AI concept can support interactive storytelling where the required technical configuration is suitable. Printed magnets or photographs can give visitors a portable campaign keepsake. At an exhibition, consider the booth, the audience queue and the surrounding stand footprint together.',
      eventType: 'Brand activation, media launch or exhibition',
      recommendations: ['magazine-photo-booth', 'dslr-photo-booth', 'ai-photo-booth', 'magnet-photo-booth'],
      planning: [
        { title: 'Approve the campaign creative', text: 'Provide the visual identity, artwork files, preferred portrait framing and brand restrictions. Discuss a proposed cover or template and obtain approval before production.' },
        { title: 'Protect the exhibition footprint', text: 'Confirm stand dimensions, organiser rules, power and connectivity. Agree the entry, participation and exit flow without obstructing neighbouring exhibitors or public aisles.' },
        { title: 'Coordinate agency and media needs', text: 'Discuss private-label or white-label requirements, guest consent, permitted sharing and digital or printed deliverables. Agree client-facing presentation and any media restrictions.' },
      ],
    },
    {
      id: 'weddings',
      navLabel: 'Luxury weddings',
      navDescription: 'Sea-facing receptions, hotel ballroom weddings and elegant private celebrations.',
      heading: 'Luxury wedding photo booth rentals in Mumbai',
      description: 'A reception overlooking the waterfront, a formal hotel celebration and an intimate club function each call for a different approach. A personalised magazine cover can reflect the wedding stationery, a mirror booth can complement a sophisticated reception, and instant or strip prints can create a keepsake in a smaller function space. For a vintage cabin or 360 video experience, check the available installation area, safe clearances and venue access before selecting the format.',
      eventType: 'Luxury wedding, reception or private celebration',
      recommendations: ['magazine-photo-booth', 'mirror-photo-booth', 'instant-photo-booth', 'vintage-photo-booth'],
      planning: [
        { title: 'Coordinate with the décor team', text: 'Share the ballroom or club layout, the wedding aesthetic and the guest arrival route. Position the experience away from busy entrances and catering circulation.' },
        { title: 'Prepare for coastal weather', text: 'For an outdoor or sea-facing location, confirm protected, dry placement, safe power and wind or rain contingencies with the venue. Check any terrace installation rules.' },
        { title: 'Personalise guest keepsakes', text: 'Provide names, dates and approved wedding artwork. Discuss the preferred print or digital format, quantities and operating periods for the reception or cocktail evening.' },
      ],
    },
  ],
  pricingIntro: 'The price of renting a photo booth in Mumbai depends on the chosen format, the event programme, requested branding and venue logistics. A short media preview, a full-day exhibition and a hotel wedding reception can require different operating hours, guest output and setup arrangements. Share your venue, event date, schedule and preferred experience to receive a tailored quote.',
  pricingFactors: [
    { title: 'Operating hours and audience flow', text: 'Selected booth, expected attendance, short conference breaks, full-day exhibition schedules and the agreed staffing scope.' },
    { title: 'Campaign or wedding production', text: 'Custom artwork, branded covers, print layouts, output quantities and any requested digital delivery or configuration.' },
    { title: 'Venue access and installation', text: 'Loading-bay reservations, service lifts, building approvals, setup and breakdown windows, and the required footprint.' },
    { title: 'Transport and weather arrangements', text: 'Exact venue location, equipment transport, agreed protection for outdoor settings and any additional logistics needed for the event.' },
  ],
  principles: [
    { title: 'Editorial quality, not generic props', text: 'Choose a visual treatment and guest output that complement the campaign, corporate identity or wedding design.' },
    { title: 'Space-aware production', text: 'Plan around the actual stand, hotel or club layout, including guest circulation and approved equipment access.' },
    { title: 'Brand and media alignment', text: 'Discuss artwork approval, agency presentation, sharing permissions and requested deliverables before the event.' },
    { title: 'Clear booking coordination', text: 'Confirm availability, logistics, scope and the operating schedule for the specific location instead of assuming every venue is suitable.' },
  ],
  gallery: [],
  areas: [
    { name: 'Bandra Kurla Complex (BKC)', context: 'Business conferences, corporate hospitality, exhibitions and brand activations; share organiser access requirements.' },
    { name: 'Andheri', context: 'Media and lifestyle events, company functions and production-led launches; confirm the exact studio or event property.' },
    { name: 'Juhu', context: 'Hotel weddings, private receptions and hospitality events; confirm protected placement for coastal or outdoor settings.' },
    { name: 'South Mumbai', context: 'Client dinners, formal galas, club celebrations and private functions; discuss loading and building rules with the venue.' },
  ],
  purchaseDescription: 'For Mumbai event agencies, photography studios, exhibition contractors and entrepreneurs, compare photo booth equipment around your intended event mix, transport and storage constraints, printing or digital workflow, and support needs. Request a separate equipment purchase quote rather than using event rental pricing.',
  guideSlugs: ['how-to-choose-a-photo-booth-for-corporate-events', 'photo-booth-rental-cost-in-india', 'best-photo-booth-ideas-for-luxury-weddings'],
} satisfies CityExperienceContent
