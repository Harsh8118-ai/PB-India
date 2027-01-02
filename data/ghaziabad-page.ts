import type { CityExperienceContent } from '@/types/city-experience'
import { images } from './images'

/** Ghaziabad's own event-market guidance for the shared city experience.
 * Concept illustrations are labelled by the layout; add only approved,
 * authentic event photography to the gallery. */
export const ghaziabadPage = {
  heroHeading: 'Premium Photo Booth Rentals in Ghaziabad',
  heroImage: images.galleryFamily,
  featured: [
    { slug: 'magazine-photo-booth', fit: 'Luxury receptions · Company celebrations · Launches' },
    { slug: 'mirror-photo-booth', fit: 'Banquet weddings · Engagement portraits' },
    { slug: 'instant-photo-booth', fit: 'Society events · Branded prints · Family keepsakes' },
    { slug: 'vintage-photo-booth', fit: 'Wedding décor · Private celebrations' },
  ],
  events: [
    {
      id: 'corporate',
      navLabel: 'Corporate events',
      navDescription: 'Employee celebrations, business gatherings, dealer conferences and annual days.',
      heading: 'Corporate photo booth rentals in Ghaziabad',
      description: 'For a company recognition evening, business conference or staff celebration around Ghaziabad and Sahibabad, choose an experience that fits the programme and your brand. A DSLR booth can provide formal portraits, a magazine frame can reflect an achievement theme or company identity, and an instant-print station can give employees and guests a keepsake to take home.',
      eventType: 'Corporate event or company celebration',
      recommendations: ['dslr-photo-booth', 'magazine-photo-booth', 'instant-photo-booth', 'strip-photo-booth'],
      planning: [
        { title: 'Fit the company programme', text: 'Share the agenda, expected guest groups, event timing and planned portrait sessions so the booth can complement rather than interrupt the function.' },
        { title: 'Confirm company artwork', text: 'Discuss approved logos, recognition or campaign themes and whether the output will be individual portraits, team photos or branded prints.' },
        { title: 'Coordinate site and hospitality access', text: 'For an office, hotel or industrial campus, share the designated event space, security permissions, power and agreed delivery and set-up window.' },
      ],
    },
    {
      id: 'brand-activations',
      navLabel: 'Brand activations',
      navDescription: 'Retail launches, showroom events, community campaigns and exhibitions.',
      heading: 'Photo booths for retail and brand activations in Ghaziabad',
      description: 'Whether the campaign is a showroom opening, a retail promotion in a shopping destination or an exhibition stand, plan the photo experience around a clear audience action and brand identity. Instant prints and photo magnets can support take-home giveaways, while an editorial magazine frame or an AI portrait concept can be developed around the creative brief.',
      eventType: 'Brand activation or retail launch',
      recommendations: ['instant-photo-booth', 'magnet-photo-booth', 'magazine-photo-booth', 'ai-photo-booth'],
      planning: [
        { title: 'Confirm placement and permissions', text: 'Share the display footprint, property or mall approvals, approach routes and permitted installation hours, especially where the event operates in a shared public space.' },
        { title: 'Plan the visitor interaction', text: 'Decide whether the experience is a quick portrait, branded giveaway or creative digital interaction. Keep space for the queue clear of the storefront and other guests.' },
        { title: 'Agree the deliverables', text: 'Discuss artwork approval, expected print volumes, digital sharing and guest consent requirements as applicable to the campaign. Agencies can raise white-label needs during enquiry.' },
      ],
    },
    {
      id: 'weddings',
      navLabel: 'Luxury weddings',
      navDescription: 'Banquet receptions, engagement evenings, sangeet and family celebrations.',
      heading: 'Luxury wedding photo booth rentals in Ghaziabad',
      description: 'From a banquet reception to a more intimate engagement celebration in Indirapuram, Vaishali or Raj Nagar Extension, a photo booth can become part of the wedding décor and the guest experience. A magazine cover can be personalised around the couple, an interactive mirror suits formal reception portraits, and a vintage or print-based format gives families a physical keepsake. A movement-led 360 experience is an option for a sangeet where the venue provides suitable clearances.',
      eventType: 'Wedding or private celebration',
      recommendations: ['mirror-photo-booth', 'magazine-photo-booth', 'vintage-photo-booth', 'instant-photo-booth', '360-photo-booth'],
      planning: [
        { title: 'Choose the experience per function', text: 'Discuss a polished portrait setup for the reception and simpler prints for the engagement or a movement-led experience for the sangeet, depending on the guest profile.' },
        { title: 'Coordinate artwork with the décor', text: 'Share invitation colours, names, layout preferences and planner references to discuss a personalised cover or print design.' },
        { title: 'Prepare the banquet or clubhouse', text: 'Confirm lift and entry access, floor space, power, arrival timing and a clear guest circulation route. For outdoor or lawn functions, discuss shelter and a weather alternative.' },
      ],
      image: images.galleryWedding,
    },
  ],
  pricingIntro: 'Photo booth rental prices in Ghaziabad depend on the experience and the event requirements. A banquet reception, a residential clubhouse celebration and a retail activation have different operating hours, footprints and output expectations. Select your preferred booth and location or share your venue and date on WhatsApp for a personalised quote.',
  pricingFactors: [
    { title: 'Booth and event hours', text: 'The requested format, event schedule and any separate function or installation periods.' },
    { title: 'Guest profile and output', text: 'Expected participation, session flow, print quantities, digital delivery and the agreed staffing requirements.' },
    { title: 'Personalisation and branding', text: 'Custom wedding covers, company logos, approved campaign assets and requested output options.' },
    { title: 'Venue and access requirements', text: 'Banquet or clubhouse rules, mall permissions, load-in access, travel and the agreed electrical arrangements.' },
  ],
  principles: [
    { title: 'Presentation that fits your occasion', text: 'Choose the booth design around a formal reception, intimate family gathering or premium brand experience.' },
    { title: 'Clear creative approvals', text: 'Discuss the couple’s aesthetic or company brand identity and confirm approved artwork before the event.' },
    { title: 'Thoughtful placement', text: 'Plan equipment footprint, guest access and circulation with the organiser, particularly at shared residential and retail venues.' },
    { title: 'Confirmed scope and availability', text: 'Agree event timing, configuration, output and venue arrangements during the quotation process.' },
  ],
  gallery: [],
  areas: [
    { name: 'Indirapuram', context: 'Private functions, clubhouse events and weddings.' },
    { name: 'Vaishali', context: 'Banquet celebrations, hospitality gatherings and local retail events.' },
    { name: 'Raj Nagar Extension', context: 'Residential society events, engagements and family functions.' },
    { name: 'Sahibabad', context: 'Business events, dealer meetings, company annual days and approved venue installations.' },
  ],
  purchaseDescription: 'For Ghaziabad-based event planners, photographers and agency operators, discuss equipment configurations based on your event market, available operating space, output workflow and support requirements. A purchase quote is separate from an event rental enquiry.',
  guideSlugs: ['best-photo-booth-ideas-for-luxury-weddings', 'photo-booth-rental-cost-in-india', 'how-to-choose-a-photo-booth-for-corporate-events'],
} satisfies CityExperienceContent
