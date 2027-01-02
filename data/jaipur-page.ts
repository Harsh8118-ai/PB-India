import type { CityExperienceContent } from '@/types/city-experience'
import { images } from './images'

/** Destination-event editorial for Jaipur, using the shared city composition.
 * Generic concept illustrations are not records of work at heritage venues.
 * Only add verified photographs to the gallery. */
export const jaipurPage = {
  heroHeading: 'Premium Photo Booth Rentals in Jaipur',
  heroImage: images.hero,
  featured: [
    { slug: 'magazine-photo-booth', fit: 'Destination weddings · Editorial reception portraits' },
    { slug: 'vintage-photo-booth', fit: 'Haveli courtyards · Heritage wedding décor' },
    { slug: 'mirror-photo-booth', fit: 'Palace-inspired receptions · Hotel ballrooms' },
    { slug: '360-photo-booth', fit: 'Sangeet · Cocktail evenings · Gala entertainment' },
  ],
  events: [
    {
      id: 'weddings',
      navLabel: 'Luxury weddings',
      navDescription: 'Destination weddings, heritage venues, receptions and multi-day functions.',
      heading: 'Destination wedding photo booth rentals in Jaipur',
      description: 'For a destination wedding in the Pink City, the photo booth should feel like part of the celebration’s visual identity, not a separate attraction. An editorial magazine frame can carry custom wedding artwork, a vintage cabin can complement a courtyard or heritage-inspired setting, and a framed mirror can suit an elegant ballroom reception. For a sangeet or cocktail evening, a 360 video experience is an option where the venue provides suitable equipment and guest clearances.',
      eventType: 'Destination wedding or private celebration',
      recommendations: ['magazine-photo-booth', 'vintage-photo-booth', 'mirror-photo-booth', '360-photo-booth', 'instant-photo-booth'],
      planning: [
        { title: 'Choose formats for each function', text: 'Discuss a printed keepsake for welcome celebrations or mehendi, editorial portraits for the reception and a video-led experience for the sangeet. Confirm whether the same setup remains in one space or moves between functions.' },
        { title: 'Respect heritage venue rules', text: 'Coordinate with the venue before finalising the design. Confirm the approved installation area, equipment access, flooring protection, power and any restrictions on attaching décor to walls or historic surfaces.' },
        { title: 'Create a cohesive wedding identity', text: 'Share wedding stationery, the couple’s names, the colour palette and planner references. Discuss cover artwork, print layouts and any digital output so they complement the wider event design.' },
      ],
      image: images.galleryGarden,
    },
    {
      id: 'corporate',
      navLabel: 'Corporate events',
      navDescription: 'Incentive trips, conferences, awards and hotel hospitality.',
      heading: 'Corporate photo booth experiences in Jaipur',
      description: 'For a conference, incentive group, awards night or gala dinner at a Jaipur hotel or resort, plan an experience around the audience and the event programme. A DSLR booth can suit formal portraits of delegates or award recipients, while a branded magazine cover offers an editorial keepsake for a welcome reception or recognition gala. An instant-print setup can work for guests who have a short networking window.',
      eventType: 'Corporate event, conference or incentive trip',
      recommendations: ['dslr-photo-booth', 'magazine-photo-booth', 'instant-photo-booth'],
      planning: [
        { title: 'Plan around the delegate schedule', text: 'Share the welcome reception, conference breaks, dinner timings and expected participation. Discuss where a portrait or print station can fit without interrupting the programme.' },
        { title: 'Align with the event producer', text: 'Provide approved company artwork, the campaign or awards identity, the organiser’s brief and the hotel contact. Confirm the creative proof and deliverables during enquiry.' },
        { title: 'Coordinate destination logistics', text: 'Share the precise hotel or resort, loading arrangements, venue access hours and any separate locations or function dates before the quote is finalised.' },
      ],
    },
    {
      id: 'brand-activations',
      navLabel: 'Brand activations',
      navDescription: 'Premium lifestyle launches, cultural events and hospitality campaigns.',
      heading: 'Photo-led brand activations and cultural events in Jaipur',
      description: 'A lifestyle launch, hospitality campaign or approved cultural-event installation in Jaipur can use photography to translate a brand identity into a guest-facing interaction. Consider a magazine cover inspired by the campaign, a creative AI portrait concept, or a print or magnet keepsake for visitors. Choose materials and styling around the brief and venue rather than treating the heritage setting as the branding itself.',
      eventType: 'Brand activation or cultural event',
      recommendations: ['magazine-photo-booth', 'ai-photo-booth', 'instant-photo-booth', 'magnet-photo-booth'],
      planning: [
        { title: 'Agree the creative brief', text: 'Share approved artwork, styling references, the audience and the desired print or digital output. Discuss customisation that works with the selected format.' },
        { title: 'Confirm the installation permissions', text: 'For public events, temporary stands or heritage properties, provide the organiser’s approval, display dimensions, safe power and access requirements.' },
        { title: 'Plan the visitor experience', text: 'Discuss visitor flow, print quantities, sharing and guest consent requirements as applicable. Event agencies can raise client-facing branding and white-label needs before quotation.' },
      ],
    },
  ],
  pricingIntro: 'The price of a photo booth rental in Jaipur depends on the experience, function schedule and destination logistics. A single reception, a multi-day wedding across several spaces and a hotel conference have different operating hours, transport and artwork requirements. Share the exact venue and full schedule to discuss the configuration and receive a personalised quote.',
  pricingFactors: [
    { title: 'Functions and booth configuration', text: 'Selected experience, number and duration of functions, any venue changes and agreed operating hours.' },
    { title: 'Guest output and staffing', text: 'Expected participation, print or digital deliverables, guest flow and the requested staffing plan.' },
    { title: 'Wedding or campaign artwork', text: 'Approved covers, personalisation, print design, brand assets and agreed production requirements.' },
    { title: 'Destination and venue logistics', text: 'Travel, loading access, installation windows, equipment protection and any agreed transport or relocation arrangements.' },
  ],
  principles: [
    { title: 'Heritage-conscious presentation', text: 'Discuss styling, footprint and placement that complement the venue while meeting its access and protection requirements.' },
    { title: 'Coordinated wedding design', text: 'Work from the planner’s creative brief and approved artwork so each proposed experience fits the wider celebration.' },
    { title: 'Multi-function planning', text: 'Plan the booth around the actual function timetable and discuss any equipment moves or changes before confirmation.' },
    { title: 'Clear destination arrangements', text: 'Confirm availability, creative requirements, logistics and the agreed deliverables for the exact property and dates.' },
  ],
  gallery: [],
  areas: [
    { name: 'Amer Road and nearby heritage venues', context: 'Destination weddings, resort functions and courtyard celebrations; confirm the exact property’s installation rules.' },
    { name: 'C-Scheme', context: 'Corporate hospitality, private functions and lifestyle brand events.' },
    { name: 'Vaishali Nagar', context: 'Banquet celebrations, receptions and family functions.' },
    { name: 'Malviya Nagar', context: 'Hotel events, business gatherings, retail launches and private celebrations.' },
  ],
  purchaseDescription: 'For Jaipur wedding planners, destination event agencies, photographers and hospitality operators, discuss purchase configurations around the intended venue types, output workflow, transport needs and support requirements. Equipment purchase enquiries are separate from destination event rentals.',
  guideSlugs: ['best-photo-booth-ideas-for-luxury-weddings', 'photo-booth-rental-cost-in-india', 'how-to-choose-a-photo-booth-for-corporate-events'],
} satisfies CityExperienceContent
