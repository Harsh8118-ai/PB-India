import type { CityExperienceContent } from '@/types/city-experience'
import { images } from './images'

/** Original Gurugram content for the shared rental-first city experience.
 * Existing generic concept imagery is labelled in the layout. Add only
 * approved, authentic event photographs to the gallery. */
export const gurugramPage = {
  heroHeading: 'Premium Photo Booth Rentals in Gurugram',
  heroImage: images.rental,
  featured: [
    { slug: 'magazine-photo-booth', fit: 'Corporate galas · Client events · Brand launches' },
    { slug: 'dslr-photo-booth', fit: 'Awards nights · Executive portraits · Conferences' },
    { slug: 'mirror-photo-booth', fit: 'Hotel ballroom receptions · Formal celebrations' },
    { slug: '360-photo-booth', fit: 'Annual days · Launch parties · Sangeet' },
  ],
  events: [
    {
      id: 'corporate',
      navLabel: 'Corporate events',
      navDescription: 'Awards, conferences, employee engagement and leadership offsites.',
      heading: 'Corporate photo booth rentals in Gurugram',
      description: 'A client reception in a hotel ballroom, an employee annual day at a company campus and a leadership offsite all need different experiences. An editorial magazine booth can give a gala a distinctive brand identity, while a studio-style DSLR booth suits formal portraits. For a short networking window, consider a compact print or portrait station that accommodates the event schedule.',
      eventType: 'Corporate event',
      recommendations: ['magazine-photo-booth', 'dslr-photo-booth', 'instant-photo-booth', '360-photo-booth'],
      planning: [
        { title: 'Start with the audience', text: 'Tell us whether the experience is for employees, executives, clients or conference delegates, and what guests should take away.' },
        { title: 'Coordinate with the organiser', text: 'Share the run of show, branding approver and agency or purchasing contact. Discuss the agreed scope and delivery requirements before confirmation.' },
        { title: 'Plan around hotel or office access', text: 'Check security procedures, service-lift dimensions, loading-bay slots and where guests can queue without blocking the venue.' },
      ],
    },
    {
      id: 'brand-activations',
      navLabel: 'Brand activations',
      navDescription: 'Premium launches, media previews, retail and campaign events.',
      heading: 'Branded photo experiences for launches and activations',
      description: 'For a product reveal, retail activation or media preview in Gurugram, design the photo experience around the campaign rather than adding a generic backdrop. Consider a magazine cover with your launch artwork, an AI portrait concept aligned with the creative brief, or a 360 video experience where movement is part of the campaign. The selected configuration should fit the host space and expected visitor flow.',
      eventType: 'Brand activation or product launch',
      recommendations: ['magazine-photo-booth', 'ai-photo-booth', '360-photo-booth', 'magnet-photo-booth'],
      planning: [
        { title: 'Creative approvals', text: 'Provide approved brand assets, campaign colours, artwork references and any exclusions. Agree the proposed output before the event.' },
        { title: 'Sharing and deliverables', text: 'Decide whether the priority is a printed keepsake, digital portrait or video. Confirm any connectivity, guest consent and asset delivery requirements as applicable.' },
        { title: 'Agency and vendor coordination', text: 'Share the event producer’s brief, placement plan and client-facing requirements. Discuss white-label arrangements and branding boundaries in advance.' },
      ],
    },
    {
      id: 'weddings',
      navLabel: 'Luxury weddings',
      navDescription: 'Hotel receptions, farmhouse weddings and private functions.',
      heading: 'Luxury wedding photo booth rentals in Gurugram',
      description: 'From formal receptions in hotel ballrooms to celebrations at farmhouses near Sohna Road, create a guest experience that works with your wedding aesthetic. A framed mirror suits a polished reception, a magazine cover makes a personal editorial portrait, and a vintage cabin can complement a garden setting. For an engagement or cocktail evening, printed keepsakes or a video experience may be a better fit, depending on the venue and guest flow.',
      eventType: 'Wedding or private celebration',
      recommendations: ['mirror-photo-booth', 'magazine-photo-booth', 'vintage-photo-booth', '360-photo-booth'],
      planning: [
        { title: 'Ballroom and banquet placement', text: 'Coordinate the booth position with your planner, photographer and décor team. Keep the reception entrance and guest circulation clear.' },
        { title: 'Farmhouse and outdoor settings', text: 'Confirm the approach road, unloading point, level ground, sheltered space, reliable power and a weather contingency.' },
        { title: 'Personalised wedding artwork', text: 'Share the couple’s names, dates, invitation aesthetic and preferred print or digital format for the proposed setup.' },
      ],
      image: images.galleryGarden,
    },
  ],
  pricingIntro: 'A photo booth rental quote in Gurugram should reflect the experience, the event schedule and the venue. A hotel awards night with a short operating window, a branded multi-session conference and an outdoor wedding may each require a different setup. Share the exact location, event timing and desired output for a tailored quote.',
  pricingFactors: [
    { title: 'Experience and operating window', text: 'The selected booth, planned session length, event duration and any separate setup periods.' },
    { title: 'Branding and production scope', text: 'Agreed artwork, custom covers or templates, print volume and requested digital deliverables.' },
    { title: 'Guest participation', text: 'Expected attendance, peak arrival times and any operational requirements for a smooth queue.' },
    { title: 'Access and installation', text: 'Hotel loading rules, office security clearance, transport, outdoor suitability and breakdown timing.' },
  ],
  principles: [
    { title: 'Creative consistency', text: 'Plan the booth presentation and output around the brand guidelines or event design, not generic rental equipment.' },
    { title: 'Format fit for the brief', text: 'Compare portrait quality, printed keepsakes and video interaction based on the audience and available space.' },
    { title: 'Clear production scope', text: 'Discuss artwork approvals, event timings, deliverables and site instructions before finalising the configuration.' },
    { title: 'Professional coordination', text: 'Align requirements with event agencies, venue teams and company organisers. Confirm execution details and availability with your quote.' },
  ],
  gallery: [],
  areas: [
    { name: 'DLF Cyber City', context: 'Corporate offices, business gatherings, client events and employee celebrations.' },
    { name: 'Golf Course Road', context: 'Executive hospitality, premium private functions and formal receptions.' },
    { name: 'MG Road', context: 'Retail launches, hospitality gatherings and brand-led experiences.' },
    { name: 'Sohna Road and nearby venues', context: 'Banquets, resort offsites and farmhouse celebrations; share the full venue location to confirm logistics.' },
  ],
  purchaseDescription: 'For event agencies, hospitality operators, studios and entrepreneurs in Gurugram, compare photo booth equipment configurations around your operating space, photography or printing workflow and intended commercial use. Request a purchase quote separately from event rental.',
  guideSlugs: ['how-to-choose-a-photo-booth-for-corporate-events', 'photo-booth-rental-cost-in-india', 'best-photo-booth-ideas-for-luxury-weddings'],
} satisfies CityExperienceContent
