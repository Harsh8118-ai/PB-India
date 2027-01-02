import type { CityExperienceContent } from '@/types/city-experience'
import { images } from './images'

/** Faridabad's own market and venue guidance for the shared city layout.
 * The media slots are generic concept illustrations, not past event work.
 * Add authentic, approved photographs to the gallery when available. */
export const faridabadPage = {
  heroHeading: 'Premium Photo Booth Rentals in Faridabad',
  heroImage: images.intro,
  featured: [
    { slug: 'magazine-photo-booth', fit: 'Dealer meets · Recognition events · Receptions' },
    { slug: 'dslr-photo-booth', fit: 'Company awards · Team portraits · Annual days' },
    { slug: 'mirror-photo-booth', fit: 'Banquet receptions · Luxury weddings' },
    { slug: 'instant-photo-booth', fit: 'Exhibitor stalls · Family functions · Branded prints' },
  ],
  events: [
    {
      id: 'corporate',
      navLabel: 'Corporate events',
      navDescription: 'Factory annual days, dealer meets, recognition ceremonies and team events.',
      heading: 'Corporate and industrial event photo booths in Faridabad',
      description: 'For Faridabad’s manufacturing and trading businesses, a photo booth can become part of a dealer conference, employee appreciation day or awards evening. Branded editorial magazine portraits give a recognition event a polished identity, while a DSLR booth can photograph award recipients or teams. For a larger staff gathering, a simple print-based experience can help guests participate without interrupting the programme.',
      eventType: 'Corporate event or dealer meet',
      recommendations: ['magazine-photo-booth', 'dslr-photo-booth', 'instant-photo-booth', 'strip-photo-booth'],
      planning: [
        { title: 'Plan dealer and employee participation', text: 'Share the agenda, guest groups, likely arrival patterns and whether the booth should operate during breaks or throughout the function.' },
        { title: 'Agree company and dealer branding', text: 'Provide the approved logos, campaign or award theme and preferred artwork. Discuss how the printed or digital portraits should represent the occasion.' },
        { title: 'Confirm the designated event space', text: 'For a factory campus, coordinate an approved visitor or event area with the venue organiser, away from operating equipment. Confirm access clearance, power and the site’s safety requirements.' },
      ],
    },
    {
      id: 'brand-activations',
      navLabel: 'Brand activations',
      navDescription: 'Trade exhibitions, fairs, showroom launches and retail campaigns.',
      heading: 'Photo booth experiences for exhibitions and brand activations',
      description: 'At a trade event, showroom launch or exhibition near Faridabad, the booth should complement the stand and make it easy for visitors to take part. A compact instant-print station can offer a physical souvenir; branded photo magnets or a campaign-specific magazine cover can be memorable giveaways. Where the space and visitor flow allow, an AI portrait experience can support a creative product theme.',
      eventType: 'Brand activation, fair or exhibition',
      recommendations: ['instant-photo-booth', 'magnet-photo-booth', 'magazine-photo-booth', 'ai-photo-booth'],
      planning: [
        { title: 'Check the exhibitor instructions', text: 'Share the stand allocation, access window, power arrangements, organiser approvals and permitted display dimensions before choosing the booth.' },
        { title: 'Choose what visitors take away', text: 'Decide on a printed portrait, photo magnet or digital asset, and discuss the proposed branding, consumables and any guest consent requirements.' },
        { title: 'Allow for changing footfall', text: 'Describe the busiest expected periods, number of event days and surrounding circulation space so staffing and output quantities can be discussed.' },
      ],
    },
    {
      id: 'weddings',
      navLabel: 'Luxury weddings',
      navDescription: 'Banquet receptions, sangeet evenings and private celebrations.',
      heading: 'Luxury wedding photo booth rentals in Faridabad',
      description: 'A Faridabad banquet reception can bring together several generations of the same family. Consider a mirror booth for an elegant entrance feature, a personalised magazine cover for editorial couple and guest portraits, or a vintage cabin for a classic décor theme. Strip and instant photographs suit guests who want a tangible memory, while a 360 setup can add a video experience to a sangeet where there is sufficient space and safe circulation.',
      eventType: 'Wedding or private celebration',
      recommendations: ['mirror-photo-booth', 'magazine-photo-booth', 'vintage-photo-booth', 'strip-photo-booth', '360-photo-booth'],
      planning: [
        { title: 'Keep the booth accessible', text: 'Agree positioning with the planner so guests of different ages and mobility needs can approach comfortably without blocking banquet entrances or dining routes.' },
        { title: 'Coordinate the keepsake design', text: 'Share the invitation palette, couple’s names and artwork references. Choose a print layout or digital output that suits the celebration.' },
        { title: 'Match setup to the wedding schedule', text: 'Confirm the arrival, reception or sangeet timings, available footprint, power and unloading conditions with the venue team.' },
      ],
      image: images.galleryFamily,
    },
  ],
  pricingIntro: 'The cost of renting a photo booth in Faridabad depends on the booth experience, the number of guests expected to participate, event hours and the agreed output. A dealer awards function, a fair stall operating over multiple days and a large family reception have different requirements. Provide the venue address and preferred format to receive an event-specific quote.',
  pricingFactors: [
    { title: 'Format and operating duration', text: 'The selected experience, event dates and agreed hours on site, including any separate operating periods.' },
    { title: 'Prints and visitor participation', text: 'Likely guest numbers, peak sessions, print quantities or digital outputs and any additional staffing requirements.' },
    { title: 'Company or wedding artwork', text: 'Approved templates, covers, logo files, personalisation and any requested production changes.' },
    { title: 'Site logistics', text: 'Venue access, organiser permissions, power, transport and safe setup or breakdown conditions.' },
  ],
  principles: [
    { title: 'Purpose-led experience', text: 'Select the booth around the recognition event, campaign audience or family celebration rather than the equipment alone.' },
    { title: 'Coordinated artwork', text: 'Plan branding and keepsakes with the organiser, using approved company, exhibitor or wedding assets.' },
    { title: 'Considered guest flow', text: 'Discuss participation, accessibility, space and the outputs that guests should receive.' },
    { title: 'Clear on-site arrangements', text: 'Confirm the event location, venue rules and equipment configuration before finalising the booking.' },
  ],
  gallery: [],
  areas: [
    { name: 'Sector 15', context: 'Private functions, family celebrations and nearby banquet settings.' },
    { name: 'Sector 16', context: 'Corporate gatherings, local business events and celebrations.' },
    { name: 'Sector 21', context: 'Weddings, community occasions and private hospitality.' },
    { name: 'Surajkund Road and nearby venues', context: 'Hospitality, exhibitions and larger event settings; confirm the organiser’s instructions for any fair or temporary installation.' },
    { name: 'Faridabad industrial venues', context: 'Dealer meetings, recognition events and company celebrations in approved event spaces.' },
  ],
  purchaseDescription: 'If you operate an event agency, exhibition service or photography business in Faridabad, discuss photo booth purchase options based on your intended usage, equipment footprint, print or digital workflow and support requirements. Equipment enquiries are separate from event rental quotations.',
  guideSlugs: ['photo-booth-rental-cost-in-india', 'how-to-choose-a-photo-booth-for-corporate-events', 'best-photo-booth-ideas-for-luxury-weddings'],
} satisfies CityExperienceContent
