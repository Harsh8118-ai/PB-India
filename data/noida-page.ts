import type { CityExperienceContent } from '@/types/city-experience'
import { images } from './images'

/** Concept images are shared generic illustrations, never claimed as Noida
 * work. Replace these slots with approved photos and add authentic gallery
 * images when available. */
export const noidaPage = {
  heroHeading: 'Premium Photo Booth Rentals in Noida',
  heroImage: images.galleryCorporate,
  featured: [
    { slug: 'magazine-photo-booth', fit: 'Brand launches · Gala portraits · Receptions' },
    { slug: 'ai-photo-booth', fit: 'Campaigns · Technology events · Exhibitions' },
    { slug: 'mirror-photo-booth', fit: 'Luxury receptions · Client hospitality' },
    { slug: 'instant-photo-booth', fit: 'Trade events · Employee celebrations · Keepsakes' },
  ],
  events: [
    {
      id: 'corporate',
      navLabel: 'Corporate events',
      navDescription: 'Annual days, awards, client evenings and office celebrations.',
      heading: 'Corporate photo booth experiences in Noida',
      description: 'For office events in Sector 62, media-industry gatherings or client hospitality in Noida, the booth should fit the programme, not interrupt it. Consider quick portraits between sessions, a branded editorial frame at an awards night, or a staffed print station for an employee event.',
      eventType: 'Corporate event',
      recommendations: ['dslr-photo-booth', 'magazine-photo-booth', 'instant-photo-booth'],
      planning: [
        { title: 'Match the event schedule', text: 'Share session breaks, arrival peaks and the operating window so the setup can be planned around your programme.' },
        { title: 'Keep the output on brand', text: 'Provide your logo, brand guidelines and approval contact for the proposed print or digital artwork.' },
        { title: 'Coordinate building access', text: 'Confirm service lifts, security clearances, power points and setup or breakdown windows with your facilities team.' },
      ],
    },
    {
      id: 'brand-activations',
      navLabel: 'Brand activations',
      navDescription: 'Campaign experiences, product launches and exhibition stands.',
      heading: 'Photo booths for brand activations and exhibitions',
      description: 'Plan a memorable interaction at a Noida product launch or a trade exhibition in nearby Greater Noida. A campaign-specific AI portrait, branded magazine cover or compact instant-print station can give visitors something tangible to take away. Choose the format around the stall footprint and the creative brief.',
      eventType: 'Brand activation or exhibition',
      recommendations: ['ai-photo-booth', 'magnet-photo-booth', 'instant-photo-booth'],
      planning: [
        { title: 'Stall layout and approvals', text: 'Share the exhibitor manual, stand drawings, permitted signage, power allowance and access timings before the event.' },
        { title: 'Visitor flow and print volume', text: 'Estimate participation for each exhibition day. Discuss queue space, consumables and whether a second station is appropriate.' },
        { title: 'Agency and brand coordination', text: 'Tell us who approves the artwork, how the installation should be presented and whether your client needs white-label execution.' },
      ],
    },
    {
      id: 'weddings',
      navLabel: 'Luxury weddings',
      navDescription: 'Reception portraits, engagement parties and private celebrations.',
      heading: 'Luxury wedding photo booth rentals in Noida',
      description: 'Choose a photo experience that complements your banquet decor, reception entrance or family celebration. A magazine cover can be designed around the couple, a mirror booth can complement a formal reception, and a vintage cabin or printed photo keepsake suits a more intimate gathering. For society clubhouses, confirm available floor space before selecting a format.',
      eventType: 'Wedding or private celebration',
      recommendations: ['mirror-photo-booth', 'magazine-photo-booth', 'vintage-photo-booth', 'strip-photo-booth'],
      planning: [
        { title: 'Reception and engagement', text: 'Plan the portrait style, wedding artwork and placement with your decorator or wedding planner.' },
        { title: 'Sangeet and family functions', text: 'Allow for guest movement, lighting and queue space. Confirm a sheltered, level position for an outdoor setup.' },
      ],
      image: images.galleryWedding,
    },
  ],
  pricingIntro: 'Rental pricing for a Noida event depends on the selected booth, time on site, guest participation and the approved creative configuration. For a multi-day expo or an office event with restricted load-in times, share the full schedule before requesting a quote.',
  pricingFactors: [
    { title: 'Format and event duration', text: 'Booth configuration, operating hours and whether the event runs across multiple days.' },
    { title: 'Footfall and deliverables', text: 'Expected sessions, print quantity, digital output and the staffing plan.' },
    { title: 'Custom branding', text: 'Artwork, campaign-specific designs, output templates and agreed enhancements.' },
    { title: 'Venue logistics', text: 'Site access, stall rules, installation windows, transport and breakdown requirements.' },
  ],
  principles: [
    { title: 'Brand-led design', text: 'Discuss artwork and output around your company identity, campaign or wedding aesthetic.' },
    { title: 'Experience-led selection', text: 'Compare interaction styles and footprint rather than choosing equipment alone.' },
    { title: 'Planned execution', text: 'Confirm the venue, crew requirements, setup times and deliverables before committing.' },
    { title: 'Agency collaboration', text: 'Discuss your client approvals and white-label requirements during the enquiry.' },
  ],
  gallery: [],
  areas: [
    { name: 'Sector 62', context: 'Office celebrations, conferences and employee events.' },
    { name: 'Sector 18', context: 'Hospitality events, launches and private functions.' },
    { name: 'Noida residential areas', context: 'Clubhouse gatherings, festivals and family celebrations.' },
    { name: 'Greater Noida & Noida Extension', context: 'Nearby exhibition halls, banquets and residential events; confirm the exact venue when requesting a quote.' },
  ],
  purchaseDescription: 'For Noida-based event agencies, studios and equipment operators, explore booth configurations, printing and digital options, support requirements and the intended use before requesting a purchase quote.',
  guideSlugs: ['how-to-choose-a-photo-booth-for-corporate-events', 'best-photo-booth-ideas-for-luxury-weddings', 'photo-booth-rental-cost-in-india'],
} satisfies CityExperienceContent
