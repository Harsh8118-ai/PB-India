import type { CityExperienceContent } from '@/types/city-experience'
import { images } from './images'

/** Ahmedabad-specific editorial for corporate, festival and wedding rentals.
 * Illustrations are labelled; add only approved event photography to gallery. */
export const ahmedabadPage = {
  heroHeading: 'Premium Photo Booth Rentals in Ahmedabad',
  heroImage: images.rental,
  featured: [
    { slug: 'magazine-photo-booth', fit: 'Dealer meets · Brand covers · Wedding portraits' },
    { slug: 'dslr-photo-booth', fit: 'Company anniversaries · Business gatherings · Formal portraits' },
    { slug: 'mirror-photo-booth', fit: 'Luxury receptions · Family celebrations' },
    { slug: '360-photo-booth', fit: 'Sangeet · Garba evenings · Celebration campaigns' },
  ],
  events: [
    {
      id: 'corporate',
      navLabel: 'Corporate events',
      navDescription: 'Dealer meets, company anniversaries, business exhibitions and recognition events.',
      heading: 'Corporate photo booth rentals for Ahmedabad businesses and dealer meets',
      description: 'A distributor gathering along SG Highway, a family-business anniversary and a customer-facing exhibition each need a different portrait experience. A DSLR booth can support formal delegate or award portraits, while an editorial magazine cover can feature an approved company milestone or dealer-meet identity. A printed strip or instant portrait can offer guests a keepsake during networking breaks. Identify which part of the programme should include the booth, especially when guests arrive in groups or move between sessions.',
      eventType: 'Corporate event, dealer meet or company anniversary',
      recommendations: ['dslr-photo-booth', 'magazine-photo-booth', 'instant-photo-booth', 'mirror-photo-booth'],
      planning: [
        { title: 'Match the dealer-meet programme', text: 'Share the agenda, guest profile, arrival windows, recognition sessions and dinner timings. Agree the operating periods and estimated participation rather than assuming the booth needs to run throughout the conference.' },
        { title: 'Coordinate with the business or venue team', text: 'Confirm the approved event space, vendor access, setup timings and any restrictions on corporate photography. Share the intended guest movement and available loading route.' },
        { title: 'Approve milestone artwork', text: 'Provide company logos, anniversary messaging, sponsor identity and approved language for the output. Agree the intended portrait or printed takeaway and the requested handover.' },
      ],
    },
    {
      id: 'brand-activations',
      navLabel: 'Brand activations',
      navDescription: 'Retail campaigns, trade exhibitions, launches and sponsored festival experiences.',
      heading: 'Branded photo booth experiences for Ahmedabad exhibitions and festival campaigns',
      description: 'For a retail showcase, business exhibition, product launch or sponsored Navratri event, use a photographic interaction that supports the campaign message. An editorial magazine cover can carry a product or sponsor identity; AI portraits can be considered for an interactive concept; and branded magnets or instant prints can offer guests a tangible souvenir. During garba or other music-led events, plan the booth away from the dance floor and agree participation windows around the event programme.',
      eventType: 'Brand activation, exhibition or sponsored festival event',
      recommendations: ['magazine-photo-booth', 'ai-photo-booth', 'magnet-photo-booth', '360-photo-booth'],
      planning: [
        { title: 'Agree the campaign creative', text: 'Share the product brief, approved artwork, sponsor hierarchy and any Gujarati or English copy required on the output. Confirm the responsible creative approver before production.' },
        { title: 'Plan for festival participation peaks', text: 'Provide expected attendance and the planned intervals during which guests can use the booth. Keep queues and participation space away from performance areas, aisles and other exhibitors.' },
        { title: 'Confirm the media and agency brief', text: 'Discuss print quantities, digital delivery, guest permissions and any cloud processing or sharing needs. Agencies can specify white-label presentation and client-facing branding before booking.' },
      ],
    },
    {
      id: 'weddings',
      navLabel: 'Luxury weddings',
      navDescription: 'Grand Gujarati weddings, multi-function celebrations, sangeet and family receptions.',
      heading: 'Luxury photo booth rentals for Ahmedabad weddings and family celebrations',
      description: 'For a Gujarati wedding with a mehendi, garba or sangeet evening and a formal reception, choose the format around each function rather than forcing one experience to fit the entire schedule. A mirror booth can complement a formal reception, a personalised magazine portrait can echo the couple’s stationery, and a vintage cabin can suit a styled banquet or farmhouse where access allows. For movement-led evenings, consider a 360 booth in an approved space, or choose instant prints for a more intimate family gathering.',
      eventType: 'Luxury wedding, sangeet or private family celebration',
      recommendations: ['mirror-photo-booth', 'magazine-photo-booth', '360-photo-booth', 'instant-photo-booth', 'vintage-photo-booth'],
      planning: [
        { title: 'Design around the function calendar', text: 'List each function, its venue, guest numbers, preferred operating time and desired keepsake. Discuss whether equipment needs to move between properties or whether different formats are appropriate.' },
        { title: 'Adapt to the reception or farmhouse', text: 'Share the approved layout, service route and safe equipment footprint. For exposed lawns or terraces, confirm a sheltered position, stable flooring, power and weather contingency with the venue.' },
        { title: 'Personalise the guest output', text: 'Provide the couple’s names, invitation artwork and preferred print or digital treatment. Agree a layout for each booked function and any family portrait or sharing preferences.' },
      ],
      image: images.galleryWedding,
    },
  ],
  pricingIntro: 'The cost of renting a photo booth in Ahmedabad depends on the selected format, event schedule, guest participation and venue arrangements. A dealer-meet dinner, a multi-evening festival activation and a wedding with several functions have different operating periods, artwork and output requirements. Share venue addresses, dates, programme and the preferred booth for a tailored rental quotation.',
  pricingFactors: [
    { title: 'Function and campaign duration', text: 'The experience, booked dates, operating hours, separate festival or wedding sessions and any agreed equipment changes.' },
    { title: 'Artwork and personalisation', text: 'Company identities, sponsor layouts, approved language, wedding names, covers and requested print or digital templates.' },
    { title: 'Guest output and participation', text: 'Expected guest flow, peak intervals, print quantity, digital delivery preferences and the staffing scope agreed for the event.' },
    { title: 'Venue access and logistics', text: 'Loading routes, hall or farmhouse requirements, transport, any planned venue changes and protected installation space.' },
  ],
  principles: [
    { title: 'Experience matched to the occasion', text: 'Choose a portrait, print or interactive format for the dealer-meet programme, campaign objectives or individual wedding function.' },
    { title: 'Consistent creative across sessions', text: 'Plan approved sponsor, company or wedding artwork and output around the event’s style and the guest experience.' },
    { title: 'Thoughtful crowd planning', text: 'Discuss participation peaks, print workflow and placement in relation to performance spaces, exhibitors and family activities.' },
    { title: 'Clear booking and production scope', text: 'Confirm the precise property, date, schedule, access, agreed deliverables and availability before finalising the rental.' },
  ],
  gallery: [],
  areas: [
    { name: 'SG Highway', context: 'Business gatherings, dealer meets, corporate hospitality and large celebrations; confirm the property and supplier access arrangements.' },
    { name: 'Prahlad Nagar', context: 'Corporate events, client gatherings, product showcases and company milestones; share the host venue and permitted installation footprint.' },
    { name: 'Bopal', context: 'Wedding venues, family functions and farmhouse celebrations; discuss travel, shelter and loading details for the precise property.' },
    { name: 'Satellite', context: 'Private receptions, retail or lifestyle campaigns and hospitality events; confirm placement and equipment entry with the organiser.' },
  ],
  purchaseDescription: 'For Ahmedabad event producers, photography studios, festival organisers and booth operators, compare equipment around your planned event mix, transport and storage, guest output workflow and support needs. Discuss equipment purchase separately from event rental pricing.',
  guideSlugs: ['how-to-choose-a-photo-booth-for-corporate-events', 'photo-booth-rental-cost-in-india', 'best-photo-booth-ideas-for-luxury-weddings'],
} satisfies CityExperienceContent
