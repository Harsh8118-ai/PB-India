import type { CityExperienceContent } from '@/types/city-experience'
import { images } from './images'

/** Bengaluru-specific rental editorial. The shared layout identifies
 * illustrative media; add only authentic, approved photos to the gallery. */
export const bengaluruPage = {
  heroHeading: 'Premium Photo Booth Rentals in Bengaluru',
  heroImage: images.galleryCorporate,
  featured: [
    { slug: 'magazine-photo-booth', fit: 'Product reveals · Company milestones · Wedding covers' },
    { slug: 'ai-photo-booth', fit: 'Technology showcases · Interactive portrait campaigns' },
    { slug: 'dslr-photo-booth', fit: 'Conferences · Founder events · Awards portraits' },
    { slug: 'vintage-photo-booth', fit: 'Garden receptions · Styled private celebrations' },
  ],
  events: [
    {
      id: 'corporate',
      navLabel: 'Corporate events',
      navDescription: 'Technology conferences, startup gatherings, employee milestones and offsites.',
      heading: 'Corporate photo booth rentals for Bengaluru’s technology and business events',
      description: 'A company awards evening in Whitefield, a founder gathering in Koramangala and a conference with tightly scheduled delegate breaks require different experiences. Consider studio-style DSLR portraits for a formal business programme, editorial magazine portraits with approved company artwork for a milestone celebration, or instant prints for a team keepsake. For an offsite or a programme split across rooms, confirm when and where the booth is needed rather than assuming a single installation will suit every session.',
      eventType: 'Corporate event, technology conference or employee celebration',
      recommendations: ['dslr-photo-booth', 'magazine-photo-booth', 'instant-photo-booth', '360-photo-booth'],
      planning: [
        { title: 'Map the conference timetable', text: 'Share session timings, delegate count and the networking schedule. Discuss whether the booth should serve short breaks or a longer social programme and plan throughput accordingly.' },
        { title: 'Work with office or hotel teams', text: 'Confirm vendor access, service lifts, the approved photography area and setup windows. For an office campus, clarify any restrictions on capturing employees, premises or confidential displays.' },
        { title: 'Coordinate the offsite brief', text: 'For an event outside the city, share the complete venue address, producer contact, loading arrangements and programme. Confirm any requested staff, travel and output requirements before booking.' },
      ],
    },
    {
      id: 'brand-activations',
      navLabel: 'Brand activations',
      navDescription: 'SaaS launches, demo days, consumer campaigns and experiential exhibitions.',
      heading: 'Branded photo booth experiences for Bengaluru product launches',
      description: 'An interactive campaign should complement a product demonstration instead of distracting from it. For a software launch, consumer-brand experience or technology exhibition, an AI portrait concept can be discussed around approved campaign imagery, and a magazine cover or DSLR portrait can create a consistent visual treatment. When a printed takeaway is more valuable than a digital interaction, consider instant prints or magnets. Select the format around the audience, creative brief and technical conditions.',
      eventType: 'Brand activation, technology launch or exhibition',
      recommendations: ['ai-photo-booth', 'magazine-photo-booth', 'dslr-photo-booth', 'magnet-photo-booth'],
      planning: [
        { title: 'Agree the creative workflow', text: 'Provide approved logos, type, colours and visual references. Discuss the proposed output, brand exclusions and the person authorised to approve the creative.' },
        { title: 'Check connectivity before launch day', text: 'For cloud processing, digital delivery or live sharing, confirm suitable venue connectivity and any network restrictions. Discuss a fallback output where the selected configuration supports it.' },
        { title: 'Align consent and agency requirements', text: 'Clarify guest consent, permitted sharing, retention and file handover requirements with the organiser. Agencies can discuss white-label presentation and client-facing branding before confirmation.' },
      ],
    },
    {
      id: 'weddings',
      navLabel: 'Luxury weddings',
      navDescription: 'Garden receptions, elegant hotel weddings, cocktail evenings and private functions.',
      heading: 'Luxury garden and wedding photo booth rentals in Bengaluru',
      description: 'For a garden ceremony, a courtyard cocktail evening or a reception in a hotel ballroom, choose a photographic experience that complements the styling. A vintage cabin can add character to a sheltered garden setting, a mirror can suit formal guest portraits, and a personalised magazine cover can echo the couple’s stationery. An instant-print or strip experience can offer a tangible reminder of a smaller function without demanding a large production footprint.',
      eventType: 'Luxury wedding, garden reception or private celebration',
      recommendations: ['vintage-photo-booth', 'mirror-photo-booth', 'magazine-photo-booth', 'instant-photo-booth'],
      planning: [
        { title: 'Plan the transition from lawn to ballroom', text: 'Share the venue plan and guest movement between functions. Choose a position that remains accessible, avoids blocking circulation and can accommodate the selected booth’s footprint.' },
        { title: 'Have a covered alternative', text: 'For lawns and courtyards, confirm dry and level placement, safe power, access for equipment and a rain contingency. Discuss whether evening lighting or changes in venue affect the proposed setup.' },
        { title: 'Design the guest keepsake', text: 'Share the couple’s names, wedding stationery and preferred output. Agree the cover design, print layout, operating period and delivery scope before the event.' },
      ],
      image: images.galleryGarden,
    },
  ],
  pricingIntro: 'The cost of renting a photo booth in Bengaluru depends on the chosen experience, session schedule, creative requirements and venue logistics. A short founder reception, a multi-day technology exhibition and an outdoor wedding each have different production requirements. Share the venue address, date, estimated guest participation and preferred booth for a personalised rental quote.',
  pricingFactors: [
    { title: 'Schedule and guest participation', text: 'Selected format, event duration, concentrated conference breaks, expected session volume and any additional operating periods.' },
    { title: 'Creative and technical scope', text: 'Approved artwork, portrait style, print templates, interactive configuration and any agreed live-sharing or digital delivery requirements.' },
    { title: 'Print and portrait deliverables', text: 'Requested print quantities, output format, guest participation workflow and staffing or handover requirements agreed for the event.' },
    { title: 'Location and venue arrangements', text: 'Campus access, loading windows, transport, outstation venue requirements and installation or relocation constraints.' },
  ],
  principles: [
    { title: 'Technology with a purpose', text: 'Choose an interactive or portrait experience for the actual audience and campaign objective, rather than adding technology for its own sake.' },
    { title: 'Brand-controlled presentation', text: 'Align the proposed booth creative, output and client-facing presentation with approved company or wedding design.' },
    { title: 'A considered participation workflow', text: 'Discuss guest throughput, privacy requirements, output delivery and technical constraints as part of the event brief.' },
    { title: 'Venue-ready coordination', text: 'Confirm access, setup, operating hours and the agreed deliverables for the precise Bengaluru property before booking.' },
  ],
  gallery: [],
  areas: [
    { name: 'Whitefield', context: 'Technology campuses, corporate conferences and employee celebrations; confirm building or organiser access requirements.' },
    { name: 'Koramangala', context: 'Founder gatherings, startup launches, agency-led activations and private functions.' },
    { name: 'HSR Layout', context: 'Company events, product showcases and client gatherings; discuss actual space and approved operating windows.' },
    { name: 'Indiranagar', context: 'Lifestyle brand campaigns, hospitality events and elegant private celebrations; confirm equipment access with the venue.' },
  ],
  purchaseDescription: 'For Bengaluru event agencies, technology-experience providers, photography studios and new booth operators, compare equipment around the intended event mix, portrait or print workflow, connectivity needs, transport and support. Discuss equipment purchase separately from event rental.',
  guideSlugs: ['how-to-choose-a-photo-booth-for-corporate-events', 'photo-booth-rental-cost-in-india', 'best-photo-booth-ideas-for-luxury-weddings'],
} satisfies CityExperienceContent
