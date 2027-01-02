import type { City, CitySlug } from '@/types/city'
import { images } from './images'

/**
 * Single source of truth for city landing-page content.
 *
 * Content rules:
 *  - Local context is limited to general, well-known characteristics of each
 *    city (venue types, seasons, event culture). No invented projects, clients,
 *    venues worked at, offices, partnerships or statistics.
 *  - Availability follows the confirmed business position: every booth is
 *    offered for rental and purchase enquiries in every listed city, with
 *    date-specific availability confirmed at enquiry.
 *  - Every section below is written per city so pages are not interchangeable.
 *
 * `productNotes` holds city-specific notes for the catalogue (display order).
 */
export const cities: City[] = [
  {
    slug: 'delhi',
    name: 'Delhi',
    state: 'Delhi',
    seo: {
      title: 'Photo Booth Rental in Delhi',
      description: 'Discover premium photo booth rentals in Delhi for weddings, corporate events and brand activations. Explore our booth experiences and request a quote.',
      image: images.delhiSocial,
    },
    tagline: 'Premium photo-led experiences for weddings, corporate events and brand activations. Designed around your occasion, your audience and your identity.',
    blurb: 'Premium photo-led experiences for weddings, brands and celebrations',
    intro: [
      'Based in Delhi NCR, Indian Booths helps event planners, companies and wedding hosts choose experiences around the event rather than a piece of equipment. Explore editorial portraits, interactive installations and printed keepsakes.',
      'Tell us your date, venue and creative brief. We will discuss suitable formats, branding, deliverables and logistics before confirming your quote and availability.',
    ],
    weddings: {
      heading: 'Luxury wedding photo booth experiences in Delhi',
      text: 'From a reception in a hotel ballroom to a sangeet on a farmhouse lawn, the right booth should feel like part of the celebration. Choose an editorial magazine frame, an elegant mirror, a classic vintage cabin or a printed keepsake that guests can take home.',
    },
    corporate: {
      heading: 'Corporate photo booths & brand activations in Delhi',
      text: 'Give guests a reason to interact with your brand. Plan a photo-led experience for a launch, conference, gala, exhibition or employee event, with the creative direction, branding and guest workflow discussed around your campaign objectives.',
    },
    localContext: [
      {
        title: 'Hotel ballrooms and conferences',
        text: 'Confirm lifts, access routes, load-in and breakdown windows, power and the venue’s guidelines before choosing a format.',
      },
      {
        title: 'Farmhouse and outdoor celebrations',
        text: 'Plan a level, sheltered position, safe power, lighting conditions and queue space, including a weather contingency.',
      },
      {
        title: 'Exhibitions and brand events',
        text: 'Share the stall dimensions, exhibitor manual, expected footfall and branding approvals. Confirm any connectivity needs for digital delivery.',
      },
    ],
    eventSlugs: ['corporate-events', 'brand-activations', 'weddings', 'exhibitions', 'private-celebrations', 'hospitality-events'],
    venueSetup: [
      'Confirm setup access, power points, dimensions and any venue restrictions.',
      'For outdoor events, agree a covered position and contingency plan before the date.',
      'Plan arrival, queue flow and breakdown around the event schedule.',
      'Share any print or artwork requirements early so the configuration and design can be agreed.',
    ],
    bookingNote: 'Share your date, exact venue, event duration and estimated guest count early, particularly for winter wedding dates. Availability is confirmed in your quote.',
    productNotes: [
      { slug: '360-photo-booth', note: 'Movement-led video for sangeet nights, launches and energetic celebrations.' },
      { slug: 'magazine-photo-booth', note: 'Life-size editorial cover framing for reception evenings, galas and branded launches.' },
      { slug: 'mirror-photo-booth', note: 'Elegant interactive portraits for hotel ballrooms, receptions and corporate hospitality.' },
      { slug: 'vintage-photo-booth', note: 'A classic cabin for celebrations where the booth itself becomes a design feature.' },
      { slug: 'ai-photo-booth', note: 'Creative portrait concepts for activations and conferences; confirm supported AI effects during enquiry.' },
      { slug: 'dslr-photo-booth', note: 'Polished camera-led portraits for awards, conferences and portrait experiences.' },
      { slug: 'instant-photo-booth', note: 'On-site printed photographs for engagements, family gatherings and branded keepsakes.' },
      { slug: 'strip-photo-booth', note: 'A multi-frame printed strip suited to family functions and informal celebrations.' },
      { slug: 'magnet-photo-booth', note: 'A physical photo magnet keepsake for exhibitions, brand stands and celebrations.' },
    ],
    faqs: [
      {
        q: 'How much does a photo booth rental cost in Delhi?',
        a: 'Each quote reflects the booth, event duration, guest count, venue logistics, branding, print or digital deliverables and any agreed upgrades. Share your date and requirements for a tailored quote based on your event.',
      },
      {
        q: 'Which photo booth is best for a wedding in Delhi?',
        a: 'Magazine and mirror booths suit reception portraits, vintage suits classic settings, 360 suits movement-led celebrations, and instant or strip booths suit printed keepsakes. We can help match the format to your venue, function and guest count.',
      },
      {
        q: 'Do you provide photo booths for corporate events and exhibitions?',
        a: 'Yes, enquiries are open for corporate events, exhibitions, conferences, product launches and brand activations. Tell us about the audience, stall or venue layout, creative brief and expected participation so we can discuss a suitable format.',
      },
      {
        q: 'Can I customise the photo booth with my company branding?',
        a: 'Customisation depends on the format and configuration. Share your logo, colours, artwork guidelines and required output so we can discuss options such as magazine covers, backgrounds or branded print designs and agree the details in your quote.',
      },
      {
        q: 'Are instant prints and digital copies available?',
        a: 'Instant, strip and magnet formats are designed around physical keepsakes; other formats may offer print or digital delivery options depending on the configuration. Confirm the output, print quantity and delivery method with your quote.',
      },
      {
        q: 'How much space and power does a photo booth need?',
        a: 'Requirements vary by booth. An open camera or print station and a larger cabin or rotating platform need different clearances. Share the venue dimensions, access route, power provision and intended guest flow before we agree a setup.',
      },
      {
        q: 'Can I rent a photo booth for an outdoor venue in Delhi?',
        a: 'Outdoor setups can be discussed if the venue provides safe power, a suitable floor surface, appropriate protection and enough space for equipment and guests. We confirm feasibility for your specific date and venue.',
      },
      {
        q: 'How early should I enquire for a Delhi event?',
        a: 'Enquire once your event date and venue are known, especially for peak wedding dates or custom artwork. Availability, creative approvals, transport and installation timing are confirmed during planning.',
      },
      {
        q: 'Can I purchase photo booth equipment if I am based in Delhi?',
        a: 'Yes, purchase enquiries are accepted for our nine existing formats. Tell us whether you are adding to an event business or beginning a new venture so we can discuss the configuration, optional upgrades and quote.',
      },
    ],
    nearby: ['noida', 'gurugram', 'ghaziabad', 'faridabad'],
    areas: ['South Delhi', 'Aerocity', 'Central Delhi', 'West Delhi', 'Dwarka'],
    image: images.delhiHero,
  },
  {
    slug: 'noida',
    name: 'Noida',
    state: 'Uttar Pradesh',
    seo: {
      title: 'Photo Booth Rental in Noida',
      description: 'Explore premium photo booth rentals in Noida for corporate events, exhibitions, brand activations and luxury weddings. Compare booths and get a WhatsApp quote.',
      image: images.galleryCorporate,
    },
    tagline: 'Brand-led photo booth experiences for corporate events, exhibitions and luxury weddings in Noida. Choose your format and request a tailored quote on WhatsApp.',
    blurb: 'Corporate campuses, expo halls and large housing societies',
    intro: [
      'From corporate offices and media businesses to banquet venues and residential communities, Noida has varied event settings. For trade shows in nearby Greater Noida, share the exhibition hall and stall details so we can discuss a suitable setup.',
      'Indian Booths offers photo booth rental and equipment enquiries in Noida. Share your venue, event date and preferred experience to discuss a suitable configuration.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Noida',
      text: 'Weddings in Noida take place in banquet halls, resorts and society clubhouses across the city and Greater Noida, often with smaller engagement and housewarming functions around them. Compact, easy-to-use formats suit society gatherings, while larger banquet venues have room for a mirror, magazine or 360 booth at the reception.',
    },
    corporate: {
      heading: 'Corporate events in Noida',
      text: 'Office annual days, client evenings and media-industry events are a regular part of Noida’s calendar, and Greater Noida’s exhibition halls add trade-show activations. Quick-session formats such as instant, strip and AI booths suit attendees moving between sessions, while magnet and instant booths work as stall giveaways.',
    },
    localContext: [
      {
        title: 'Corporate and media businesses',
        text: 'Offices and media businesses regularly host team events, client evenings and launches. Compact, quick-session formats work well when staff and guests are moving between sessions.',
      },
      {
        title: 'Exhibitions and expos',
        text: 'Greater Noida hosts large trade exhibitions. Stall activations need compact footprints and fast sessions, and exhibitor rules on power and space usually apply.',
      },
      {
        title: 'Residential society events',
        text: 'Large housing societies hold festivals and community celebrations, often in clubhouses or open grounds, where simple formats that all ages can use work best.',
      },
    ],
    eventSlugs: ['corporate-events', 'brand-activations', 'exhibitions', 'private-celebrations', 'weddings'],
    venueSetup: [
      'For exhibitions, request the exhibitor manual early; it sets power, space and branding rules.',
      'Society clubhouses may have rules on noise, timings and vehicle entry, so confirm these with the committee.',
      'Weekday corporate events often finish earlier; agree setup and breakdown times in writing.',
    ],
    bookingNote: 'For exhibition use, send the stall dimensions or exhibitor manual with your enquiry.',
    productNotes: [
      {
        slug: '360-photo-booth',
        note: 'Adds energy to society festivals, office parties and launch evenings, provided there is clear floor space for the platform.',
      },
      {
        slug: 'magazine-photo-booth',
        note: 'A custom cover gives corporate galas and weddings in Noida a branded, display-worthy keepsake.',
      },
      {
        slug: 'mirror-photo-booth',
        note: 'An elegant option for banquet-hall receptions, where a framed mirror doubles as decor.',
      },
      {
        slug: 'vintage-photo-booth',
        note: 'Works in larger clubhouses and banquet foyers, where the cabin has room and the curtain gives guests a private moment.',
      },
      {
        slug: 'ai-photo-booth',
        note: 'A talking-point format for tech and product launches around the city’s corporate community.',
      },
      {
        slug: 'dslr-photo-booth',
        note: 'Portrait quality matters at the corporate events, awards and media gatherings that fill Noida’s calendar.',
      },
      {
        slug: 'instant-photo-booth',
        note: 'Printed keepsakes suit exhibition stalls, where a photograph in hand brings people back to your stand.',
      },
      {
        slug: 'strip-photo-booth',
        note: 'Simple and familiar, a good fit for society festivals and family-friendly celebrations.',
      },
      { slug: 'magnet-photo-booth', note: 'A distinctive giveaway for stalls and brand stands at trade events.' },
    ],
    faqs: [
      {
        q: 'How much does a photo booth rental cost in Noida?',
        a: 'The quote depends on the chosen booth, event hours, location, guest count, artwork and print or digital deliverables. Select a booth and Noida in our pricing selector, or send your requirements on WhatsApp for an event-specific quotation.',
      },
      {
        q: 'Which photo booth is suitable for a corporate event in Noida?',
        a: 'A DSLR booth can suit formal portraits, a magazine booth can be designed for a branded gala or launch, and an instant booth can provide printed keepsakes. Share the schedule, venue and expected participation to discuss the right configuration.',
      },
      {
        q: 'Can I customise a photo booth for my brand activation?',
        a: 'Share your brand guidelines, campaign concept, artwork approvals and preferred output. We can discuss suitable branding and customisation for the selected format before confirming the configuration.',
      },
      {
        q: 'Can I rent a magazine or mirror photo booth for a wedding in Noida?',
        a: 'Yes, both formats are available for rental enquiries. Share the wedding date, venue and decor concept; we will discuss the setup, custom artwork and date-specific availability.',
      },
      {
        q: 'Can I hire a photo booth for an expo in Greater Noida?',
        a: 'You can enquire for exhibition use. Share the hall, stall size and exhibition dates, and we will suggest compact formats suited to stall activations.',
      },
      {
        q: 'Do you cover residential society events in Noida?',
        a: 'Yes. Society events are included in rental enquiries. Mention the clubhouse or ground and any society rules on setup times.',
      },
      {
        q: 'Is Noida covered under the same service as Delhi?',
        a: 'Noida has its own enquiry page, since venues and logistics differ, but nearby Delhi and Gurugram events can also be discussed together if you are planning in the region.',
      },
      {
        q: 'Which format is best for a society festival in Noida?',
        a: 'Simple, tactile formats such as strip, instant or magnet booths work well because all ages can use them without help. Tell us the clubhouse or ground and the expected attendance so we can plan queue flow and print media.',
      },
      {
        q: 'How should we plan consumables for a busy stall in Greater Noida?',
        a: 'Print-based formats use media at a rate that depends on footfall, so share your expected visitor numbers. We plan media for each day and can suggest a second printer or station if queues are likely.',
      },
    ],
    nearby: ['delhi', 'ghaziabad', 'gurugram', 'faridabad'],
    areas: ['Sector 18', 'Sector 62', 'Greater Noida', 'Noida Extension'],
    image: null,
  },
  {
    slug: 'gurugram',
    name: 'Gurugram',
    state: 'Haryana',
    seo: {
      title: 'Photo Booth Rental in Gurugram (Gurgaon)',
      description: 'Premium photo booth rentals in Gurugram (Gurgaon) for corporate galas, brand launches and luxury weddings. Explore experiences and get a WhatsApp quote.',
      image: images.rental,
    },
    tagline: 'Editorial photo experiences for corporate events, premium launches and luxury weddings across Gurugram (Gurgaon). Compare formats and request a quote on WhatsApp.',
    blurb: 'Corporate towers, hotels and offsites',
    intro: [
      'From business addresses around DLF Cyber City and Golf Course Road to hospitality venues and farmhouses near Sohna Road, event settings in Gurugram vary considerably. Share the actual venue address, operating hours and access rules so we can discuss a suitable rental configuration.',
      'Indian Booths helps Gurugram organisers compare photo booth experiences for rental based on the audience, venue, creative brief and desired output. Equipment purchase enquiries are also welcome.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Gurugram',
      text: 'Weddings and private celebrations in Gurugram often use banquet venues and farmhouses on the edges of the city, alongside hotel ballrooms. Venues further out mean longer access roads, so share the address early. A vintage or magazine booth gives lawn receptions a decorative focal point, while instant and strip booths suit smaller family functions.',
    },
    corporate: {
      heading: 'Corporate events in Gurugram',
      text: 'Corporate towers, hotels and clubs host annual days, client evenings and launches through the year. Branded outputs matter most: a custom magazine cover, branded photo templates or AI styles can carry a company’s look, and queue-friendly formats keep client evenings flowing.',
    },
    localContext: [
      {
        title: 'A corporate event calendar',
        text: 'Company annual days, client evenings and team offsites are a regular part of the city’s event schedule. Branded outputs and fast sessions tend to matter most.',
      },
      {
        title: 'Hotels and clubs',
        text: 'Hotel ballrooms and clubs usually have set load-in windows, loading-bay rules and limits on placement. Raise these with the venue before choosing a format.',
      },
      {
        title: 'Celebrations on the city’s edges',
        text: 'Weddings and private functions often use banquet venues and farmhouses on the outskirts, where access roads and power arrangements need checking.',
      },
    ],
    eventSlugs: ['corporate-events', 'brand-activations', 'hospitality-events', 'weddings'],
    venueSetup: [
      'Corporate events often need logo files and brand guidelines in advance for overlays and templates; send them early.',
      'Ask the hotel or club for loading-bay hours and lift dimensions before choosing a larger booth.',
      'For offsites at resorts on the city’s edge, confirm travel time and power access ahead of the date.',
    ],
    bookingNote: 'For corporate events, send logo files and brand guidelines with your enquiry so design proofs can begin early.',
    productNotes: [
      { slug: '360-photo-booth', note: 'Adds energy to annual days and launch parties.' },
      {
        slug: 'magazine-photo-booth',
        note: 'An editorial cover with approved company artwork can give client evenings and gala portraits a distinctive branded look.',
      },
      { slug: 'mirror-photo-booth', note: 'A refined option for hotel ballroom receptions and formal dinners.' },
      {
        slug: 'vintage-photo-booth',
        note: 'A period cabin gives hotel lawns and club terraces a distinctive, decor-friendly focal point.',
      },
      {
        slug: 'ai-photo-booth',
        note: 'Fits technology and brand events where a creative, shareable format sets the tone.',
      },
      {
        slug: 'dslr-photo-booth',
        note: 'Well suited to client evenings and award nights where portrait quality reflects on the host.',
      },
      {
        slug: 'instant-photo-booth',
        note: 'Printed photos work as take-home souvenirs at client events and offsites around the city.',
      },
      {
        slug: 'strip-photo-booth',
        note: 'Compact and quick, a good fit for team celebrations where people drop in between conversations.',
      },
      {
        slug: 'magnet-photo-booth',
        note: 'A branded photo magnet offers a tangible keepsake for employee celebrations, client hospitality or a campaign stand.',
      },
    ],
    faqs: [
      {
        q: 'What is the price of a photo booth rental in Gurugram?',
        a: 'Rental pricing is tailored to the selected booth, event hours, venue, guest flow, artwork and print or digital deliverables. Use the pricing selector with your preferred booth and Gurugram, or request a quote on WhatsApp with the event details.',
      },
      {
        q: 'Which photo booth is best for a corporate gala in Gurgaon?',
        a: 'A magazine booth can suit a branded gala, a DSLR booth can provide studio-style portraits, and a 360 booth can add a video experience to a launch or annual day. Share the event format, audience and available space so we can discuss the configuration.',
      },
      {
        q: 'Can I rent a booth for a luxury wedding or farmhouse reception in Gurugram?',
        a: 'Yes, wedding and private-event rental enquiries are welcome. Provide the exact venue, date, layout and décor brief. For an outdoor or farmhouse setup, confirm shelter, surface, access and suitable power before finalising the booth.',
      },
      {
        q: 'Can you coordinate with our event agency or corporate organiser?',
        a: 'Share the event brief, venue contact, branding approvals and client-facing requirements. Agency coordination, agreed deliverables and white-label needs can be discussed before the quote is confirmed.',
      },
      {
        q: 'Can a photo booth carry our company branding in Gurugram?',
        a: 'We can discuss approved logos, overlays, print templates and compatible backdrop or cover designs for your selected configuration. Send brand files and artwork requirements with your enquiry.',
      },
      {
        q: 'Can I rent for an offsite near Gurugram?',
        a: 'Rental enquiries include offsites and venues around the city. Share the venue and date and we will confirm logistics.',
      },
      {
        q: 'Do you offer booths for sale to corporate buyers in Gurugram?',
        a: 'Yes, purchase enquiries are open to businesses as well as entrepreneurs. Describe your intended use and we will outline suitable configurations.',
      },
      {
        q: 'Can a booth be set up in a hotel ballroom or club in Gurugram?',
        a: 'Hotel and club installations are subject to the property’s approval and access requirements. Share the venue, loading-bay hours, lift dimensions and placement plan to discuss which formats are practical.',
      },
      {
        q: 'Which booths work for a client evening with a short window?',
        a: 'Formats with quick sessions and clear branding, such as DSLR, instant or AI booths, keep guests moving. Tell us the guest count and event length and we will advise on session time and queue flow.',
      },
    ],
    nearby: ['delhi', 'noida', 'faridabad'],
    areas: ['Golf Course Road', 'DLF Cyber City', 'Sohna Road', 'MG Road'],
    image: null,
  },
  {
    slug: 'ghaziabad',
    name: 'Ghaziabad',
    state: 'Uttar Pradesh',
    seo: {
      title: 'Photo Booth Rental in Ghaziabad',
      description: 'Premium photo booth rentals in Ghaziabad for luxury weddings, corporate events, brand activations and private celebrations. Explore booths and get a WhatsApp quote.',
      image: images.galleryFamily,
    },
    tagline: 'Premium photo experiences for banquet weddings, company events and brand activations across Ghaziabad. Compare formats and request your personalised quote on WhatsApp.',
    blurb: 'Banquet weddings, corporate events and residential celebrations',
    intro: [
      'Plan photo booth rentals around your specific Ghaziabad event, whether it is a reception in Vaishali, a clubhouse function in Indirapuram or Raj Nagar Extension, or a company gathering around Sahibabad. Share the exact venue, timing and access requirements when you enquire.',
      'Indian Booths offers rental and equipment purchase enquiries for Ghaziabad. Compare booth experiences around the guest profile, creative direction, desired keepsake and available event space.',
    ],
    weddings: {
      heading: 'Luxury wedding photo booth rentals in Ghaziabad',
      text: 'Wedding and private-event enquiries include formal banquet receptions, engagements, sangeet evenings and residential celebrations. Choose a mirror, magazine or vintage setup around the décor, or personalised prints for an event where guests want a keepsake.',
    },
    corporate: {
      heading: 'Corporate photo booth rentals and brand activations in Ghaziabad',
      text: 'For company celebrations, dealer meetings and retail campaigns, discuss brand-approved artwork, portrait style, printed or digital deliverables and the event programme. Confirm the designated installation space and permissions with the organiser.',
    },
    localContext: [
      {
        title: 'Banquets and private functions',
        text: 'Discuss the booth placement, wedding artwork, venue access and guest circulation with the planner before confirming a format.',
      },
      {
        title: 'Residential clubhouses',
        text: 'For society and family events, confirm management permission, lift or vehicle access, suitable power, event timing and available floor space.',
      },
      {
        title: 'Business and retail events',
        text: 'For corporate gatherings and brand activations, agree the installation area, operating schedule, branding approvals and guest workflow with your organiser.',
      },
    ],
    eventSlugs: ['weddings', 'corporate-events', 'brand-activations', 'private-celebrations', 'exhibitions'],
    venueSetup: [
      'For banquet halls, share the access route, lift dimensions, power provision and available booth footprint before booking.',
      'For residential society events, confirm clubhouse or common-area permission, security entry and permitted setup and breakdown timings.',
      'For company and retail events, provide approved artwork, the venue contact and installation or display restrictions.',
      'Share a sheltered, level position and weather alternative for any outdoor event.',
    ],
    bookingNote: 'Send your date, exact Ghaziabad venue, expected guest count, function schedule and the booth experience you prefer. Availability and event requirements are confirmed in your quote.',
    productNotes: [
      { slug: '360-photo-booth', note: 'Video-led guest interaction for sangeet evenings, launches and company celebrations, subject to venue clearances.' },
      { slug: 'magazine-photo-booth', note: 'Personalised editorial covers for banquet receptions, recognition evenings and brand-led Ghaziabad events.' },
      { slug: 'mirror-photo-booth', note: 'A refined portrait experience for formal engagement functions and elegant banquet receptions.' },
      { slug: 'vintage-photo-booth', note: 'A classic cabin for celebrations where the photo booth should complement the décor.' },
      { slug: 'ai-photo-booth', note: 'Creative portraits for company campaigns, product launches and interactive retail events; confirm the supported configuration.' },
      { slug: 'dslr-photo-booth', note: 'Camera-led portraits suitable for business gatherings, company recognition and formal guest photography.' },
      { slug: 'instant-photo-booth', note: 'Physical photo keepsakes for clubhouse functions, company events and retail giveaways.' },
      { slug: 'strip-photo-booth', note: 'A multi-frame print format for informal gatherings, engagement functions and family celebrations.' },
      { slug: 'magnet-photo-booth', note: 'A personalised photo magnet for brand promotions, celebration souvenirs and company events.' },
    ],
    faqs: [
      {
        q: 'How much does a photo booth rental cost in Ghaziabad?',
        a: 'The quote depends on the booth format, event duration, venue, guest participation, artwork and output requirements. Select Ghaziabad and your preferred experience in the pricing selector or send your event requirements on WhatsApp for a tailored quotation.',
      },
      {
        q: 'Which photo booth is suitable for a luxury wedding in Ghaziabad?',
        a: 'A mirror or magazine booth can complement a formal banquet reception, while a vintage or instant-print setup may suit an engagement or family function. For a sangeet, consider a 360 booth if the venue can provide the required clearances.',
      },
      {
        q: 'Can I rent a photo booth for a society event in Indirapuram or Raj Nagar Extension?',
        a: 'Residential and private-event enquiries are welcome. Share the clubhouse or event venue, management permissions, timing, guest count and available space so a suitable setup can be discussed.',
      },
      {
        q: 'Do you take corporate event enquiries near Sahibabad?',
        a: 'Yes, enquiries are open for company gatherings, awards, dealer meetings and brand activations. Share your designated event space, access requirements, event schedule and branding brief to confirm feasibility.',
      },
      {
        q: 'Can a photo booth be customised for our wedding or brand?',
        a: 'Discuss personalised covers, approved company logos, artwork and compatible print or digital templates with us. The final customisation options depend on the selected format and agreed configuration.',
      },
      {
        q: 'Can I hire a booth for a mall or showroom activation in Ghaziabad?',
        a: 'Retail and promotional event enquiries are welcome, subject to the property’s permission and practical setup requirements. Provide the approved display area, event dates, expected visitor flow and desired output.',
      },
      {
        q: 'Can I purchase photo booth equipment in Ghaziabad?',
        a: 'Equipment purchase enquiries are welcome from agencies, photographers, venues and entrepreneurs. Share your intended use, available space and preferred workflow to discuss a configuration and separate purchase quotation.',
      },
      {
        q: 'Do you cover nearby Noida and Delhi as well?',
        a: 'Rental enquiries are open across our listed Delhi NCR locations. Share the exact venue if you are planning functions across different cities, so event availability, transport and installation requirements can be confirmed.',
      },
    ],
    nearby: ['delhi', 'noida', 'gurugram', 'faridabad'],
    areas: ['Indirapuram', 'Vaishali', 'Raj Nagar Extension', 'Sahibabad'],
    image: null,
  },
  {
    slug: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    seo: {
      title: 'Photo Booth Rental in Jaipur',
      description: 'Premium photo booth rentals in Jaipur for destination weddings, heritage receptions, corporate galas and brand activations. Explore booths and get a quote.',
      image: images.hero,
    },
    tagline: 'Editorial photo booth experiences for Jaipur destination weddings, heritage-inspired celebrations, corporate hospitality and premium brand events. Get a personalised quote on WhatsApp.',
    blurb: 'Palace weddings, heritage courtyards and winter festivals',
    intro: [
      'From heritage-inspired celebrations around Amer Road to hotel and banquet functions in C-Scheme, Vaishali Nagar and Malviya Nagar, Jaipur hosts varied event settings. Choose an experience that complements your venue while respecting its installation and access requirements.',
      'Indian Booths offers rental enquiries for destination weddings, corporate hospitality and premium brand events in Jaipur. Compare the catalogue around your function schedule, venue character, guest experience and preferred output. Equipment purchase enquiries are also welcome.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Jaipur',
      text: 'Jaipur is among India’s best-known destinations for palace and heritage weddings. Couples often hold several functions over a few days, so different booths suit different evenings: a vintage cabin or magazine booth for courtyards, a mirror booth for palace halls and a 360 booth for the sangeet. Heritage venues have their own rules on access and equipment placement.',
    },
    corporate: {
      heading: 'Corporate events in Jaipur',
      text: 'Corporate events in Jaipur include conferences, incentive groups and festival-linked brand activations, often hosted in heritage hotels or resorts. A compact DSLR or instant booth fits conference foyers, and a custom-cover magazine booth gives gala dinners a distinctive keepsake.',
    },
    localContext: [
      {
        title: 'Heritage venues',
        text: 'Palaces, forts and havelis often have rules about access, flooring, power and where equipment can stand. Compact or period-styled booths usually sit more naturally in these spaces.',
      },
      {
        title: 'Destination weddings',
        text: 'Many couples hold multi-day weddings in Jaipur with guests travelling in. Different functions call for different formats, from relaxed daytime portraits to high-energy evening entertainment.',
      },
      {
        title: 'Winter events and festivals',
        text: 'The cooler months bring weddings, festivals and cultural gatherings, including the well-known literature festival, so winter dates are in high demand.',
      },
    ],
    eventSlugs: ['weddings', 'corporate-events', 'hospitality-events', 'brand-activations', 'private-celebrations'],
    venueSetup: [
      'Check heritage venue permissions, floor protection, prohibited attachments, approved power and delivery routes with the property before confirmation.',
      'For outdoor courtyards and lawns, confirm stable ground, shelter, a weather alternative and dust protection with the organiser.',
      'For destination weddings, send the function timetable, exact venues and any equipment relocation or separate setup requirements.',
    ],
    bookingNote: 'Enquire once the venue and wedding or corporate schedule are fixed, particularly for winter celebrations and multiple functions. Event availability and destination logistics are confirmed in your quote.',
    productNotes: [
      {
        slug: '360-photo-booth',
        note: 'Adds movement to sangeet and reception evenings after a day of traditional ceremonies.',
      },
      {
        slug: 'magazine-photo-booth',
        note: 'A custom cover can carry the couple’s names and a palette drawn from the wedding’s decor.',
      },
      {
        slug: 'mirror-photo-booth',
        note: 'A framed mirror fits palace halls and ballrooms with an elegant, decorative presence.',
      },
      {
        slug: 'vintage-photo-booth',
        note: 'A period-style cabin suits courtyards and heritage interiors where a modern kiosk might feel out of place.',
      },
      {
        slug: 'ai-photo-booth',
        note: 'A creative digital portrait concept for a lifestyle launch, conference or approved cultural-event activation.',
      },
      {
        slug: 'dslr-photo-booth',
        note: 'Camera-led portraits for formal wedding outfits, jewellery details, delegate photography and gala recognition.',
      },
      {
        slug: 'instant-photo-booth',
        note: 'Prints give destination guests a souvenir of a Jaipur celebration to take home.',
      },
      {
        slug: 'strip-photo-booth',
        note: 'A familiar, compact format that suits haveli courtyards and smaller family functions.',
      },
      {
        slug: 'magnet-photo-booth',
        note: 'A small, portable souvenir for destination guests who want something to remember Jaipur by.',
      },
    ],
    faqs: [
      {
        q: 'How much does a photo booth rental cost in Jaipur?',
        a: 'The quote depends on the chosen experience, event dates and hours, venue, guest participation, approved artwork, output and destination logistics. Select Jaipur and your booth in the pricing selector or request a tailored quote on WhatsApp.',
      },
      {
        q: 'Can I book a photo booth for a multi-day destination wedding in Jaipur?',
        a: 'Multi-function rental enquiries are welcome. Send the full wedding schedule, precise venue or venues and operating hours, and tell us whether the same or different experiences are needed for each function. Availability and logistics are discussed before confirmation.',
      },
      {
        q: 'Can the magazine photo booth match our Jaipur wedding design?',
        a: 'Share wedding stationery, the couple’s names, palette and planner references. We can discuss personalised cover artwork and compatible output options for the chosen setup, subject to the agreed design and configuration.',
      },
      {
        q: 'Do you offer corporate and conference photo booth rentals in Jaipur?',
        a: 'Yes, rental enquiries are welcome for hotel conferences, awards, incentive events and brand activations. Send the event schedule, audience, branding brief and venue to discuss the right experience and practical setup.',
      },
      {
        q: 'Can a photo booth be set up in a palace or heritage venue in Jaipur?',
        a: 'Heritage installations are subject to the property’s approval and access, flooring, power and equipment rules. Share the exact venue and approved installation area so suitable formats and placements can be considered.',
      },
      {
        q: 'Which booth works best for a Jaipur wedding?',
        a: 'It depends on the function. A vintage cabin or magazine booth suits heritage settings, while a 360 booth adds energy to a sangeet. We can recommend a combination based on your schedule.',
      },
      {
        q: 'Do you offer purchase options in Jaipur?',
        a: 'Yes. Purchase enquiries are open for all formats, including for wedding planners and event companies based in or serving Jaipur.',
      },
      {
        q: 'How do I choose a booth for each function of a Jaipur wedding?',
        a: 'Start with the mood of each evening: period-styled or framed formats such as vintage, magazine and mirror booths sit naturally in heritage settings, while a 360 booth suits music-led nights. Send your schedule and we can suggest a combination.',
      },
      {
        q: 'What can a booth do for a corporate or festival-linked event in Jaipur?',
        a: 'At conferences, incentive trips and brand activations a booth gives guests a reason to stop, interact and share. Branded templates, covers and overlays carry your look, and print-based formats give visitors something to take home. Tell us the audience and venue and we will suggest a format.',
      },
    ],
    nearby: ['udaipur', 'delhi'],
    areas: ['C-Scheme', 'Vaishali Nagar', 'Malviya Nagar', 'Amer Road'],
    image: images.cityJaipur,
  },
  {
    slug: 'udaipur',
    name: 'Udaipur',
    state: 'Rajasthan',
    seo: {
      title: 'Photo Booth Rental in Udaipur',
      description: 'Premium photo booth rentals in Udaipur for lakeside destination weddings, palace receptions, corporate retreats and luxury brand events. Get a tailored quote.',
      image: images.galleryWedding,
    },
    tagline: 'Editorial photo experiences for Udaipur destination weddings, lake-view receptions, corporate retreats and premium hospitality events. Request a personalised quote on WhatsApp.',
    blurb: 'Lake-view palaces and multi-day destination weddings',
    intro: [
      'From lake-view celebrations around Lake Pichola and Fateh Sagar to banquet functions in Hiran Magri, Udaipur has varied event settings. Confirm each property’s approved installation space and access route before finalising the photo booth format.',
      'Indian Booths offers photo booth rental enquiries for Udaipur destination weddings, corporate hospitality and brand experiences. Compare the setup around your function schedule, venue access, creative brief and desired keepsake. Equipment purchase enquiries are also welcome.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Udaipur',
      text: 'Udaipur’s lakes and palace hotels make it a favourite for destination weddings, usually spread across several days for guests who have travelled in. A compact instant or strip booth gives out-of-town guests a printed keepsake, while a vintage cabin, framed mirror or magazine booth suits courtyards and ballrooms where access allows.',
    },
    corporate: {
      heading: 'Corporate events in Udaipur',
      text: 'Corporate groups visit Udaipur for retreats, incentive trips and leadership meetings, often at lakeside hotels. A DSLR or magazine booth fits gala dinners, and a compact AI or instant booth works for welcome evenings. Venue access can be limited, so format size matters.',
    },
    localContext: [
      {
        title: 'Lakeside and palace venues',
        text: 'Many venues sit by water or inside historic properties. Access may involve narrow roads, stairs, or even boats, so equipment size and weight matter.',
      },
      {
        title: 'Multi-day destination weddings',
        text: 'Guests arrive for several days of events. A booth that works at a welcome evening might differ from the one for the final reception.',
      },
      {
        title: 'Venue rules',
        text: 'Heritage and hotel properties often have rules on equipment, timings and power. Confirm these with the venue and your planner early.',
      },
    ],
    eventSlugs: ['weddings', 'corporate-events', 'hospitality-events', 'private-celebrations', 'brand-activations'],
    venueSetup: [
      'Confirm the authorised unloading point, equipment route, lift or stair dimensions and any venue-managed transfer requirements.',
      'For restricted-access properties, discuss transportability and the approved footprint before selecting any larger equipment. Confirm venue permission and practical feasibility.',
      'Agree the setup and breakdown windows with each property. For terraces or waterfront venues, confirm sheltered, level ground, safe power and suitable clearance away from water.',
    ],
    bookingNote: 'Share the precise property, function dates and operating hours, authorised access route and any transfers between locations. Venue permissions, availability and destination logistics are confirmed during enquiry.',
    productNotes: [
      {
        slug: '360-photo-booth',
        note: 'A movement-led option for suitable halls or approved outdoor spaces, with level flooring, equipment access and sufficient guest clearances.',
      },
      {
        slug: 'magazine-photo-booth',
        note: 'A cover design built around the couple suits welcome evenings and receptions alike.',
      },
      {
        slug: 'mirror-photo-booth',
        note: 'A framed portrait experience for formal ballroom receptions, subject to property access and the agreed installation area.',
      },
      {
        slug: 'vintage-photo-booth',
        note: 'A classic cabin suits courtyards and terraces, though its size needs checking against venue access.',
      },
      {
        slug: 'ai-photo-booth',
        note: 'A creative digital portrait option for retreats or brand showcases; confirm supported effects and any connectivity requirements.',
      },
      {
        slug: 'dslr-photo-booth',
        note: 'Well-lit portraits against palace and lake settings, with controlled lighting for evening events.',
      },
      { slug: 'instant-photo-booth', note: 'Prints work as take-home keepsakes for guests who have travelled in.' },
      {
        slug: 'strip-photo-booth',
        note: 'A compact, easy-to-move format that suits venues where access is limited.',
      },
      {
        slug: 'magnet-photo-booth',
        note: 'A portable keepsake for destination guests who have travelled to Udaipur for the occasion.',
      },
    ],
    faqs: [
      {
        q: 'How much does a photo booth rental cost in Udaipur?',
        a: 'Pricing depends on the booth, event dates and operating hours, exact venue, access and transport requirements, artwork, guest participation and desired outputs. Select Udaipur and your booth in the pricing selector or request a tailored quote on WhatsApp.',
      },
      {
        q: 'Can I book photo booths for several functions of an Udaipur destination wedding?',
        a: 'Multi-function wedding enquiries are welcome. Send the dates, venues, welcome party, mehendi, sangeet and reception timings, and preferred experience for each function. We will discuss the arrangements and confirm feasibility and availability for your schedule.',
      },
      {
        q: 'Can the booth carry our destination wedding artwork?',
        a: 'Share the wedding stationery, couple’s names, palette and approved artwork references. We can discuss a personalised magazine cover, print template or compatible digital output, subject to the selected format and agreed design.',
      },
      {
        q: 'Do you offer corporate retreat and hospitality-event photo booth rentals in Udaipur?',
        a: 'Yes, rental enquiries are welcome for retreats, incentive groups, hotel conferences, recognition dinners and brand activations. Share the itinerary, event venue, guest profile and branding brief so the configuration and logistics can be discussed.',
      },
      {
        q: 'Can you set up at a lake-view or island venue?',
        a: 'Lake-view, island and heritage venue installations are subject to property approval and safe, authorised equipment access. Share the precise venue, approved installation area and transfer constraints so practical formats can be considered.',
      },
      {
        q: 'Which booth suits an Udaipur destination wedding?',
        a: 'A magazine or mirror booth can suit a formal reception, a vintage cabin may complement a heritage-inspired setting where access permits, and an instant or strip booth can offer travelling guests a printed keepsake. Confirm the chosen property and function first.',
      },
      {
        q: 'Can I buy a booth if I plan weddings in Udaipur?',
        a: 'Yes. Purchase enquiries are open for wedding planners and event companies. Tell us about the events you plan to serve so we can suggest suitable formats.',
      },
      {
        q: 'How early should I plan a booth for an Udaipur destination wedding?',
        a: 'As soon as your venue and dates are fixed. Moving equipment into palace and lakeside properties takes planning, and custom designs need time for proofs.',
      },
      {
        q: 'Which booths are easiest to place at a hard-to-reach Udaipur venue?',
        a: 'Consider smaller configurations such as instant, strip, magnet or DSLR experiences where access is limited, subject to their actual dimensions, equipment requirements and venue permissions. Share the installation route before selecting a format.',
      },
    ],
    nearby: ['jaipur', 'ahmedabad'],
    areas: ['Fateh Sagar', 'Lake Pichola', 'Hiran Magri'],
    image: null,
  },
  {
    slug: 'dehradun',
    name: 'Dehradun',
    state: 'Uttarakhand',
    seo: {
      title: 'Photo Booth Rental in Dehradun',
      description: 'Hire premium photo booths in Dehradun for resort weddings, corporate retreats and brand activations. Explore experiences, pricing and WhatsApp quotes.',
      image: images.galleryWedding,
    },
    tagline: 'Premium photo booth experiences for Dehradun’s destination weddings, resort retreats and curated events.',
    blurb: 'Doon Valley weddings, corporate retreats and resort celebrations',
    intro: [
      'Plan a photo booth rental for a hotel reception along Rajpur Road, a destination wedding on Mussoorie Road, a garden celebration around Sahastradhara Road or an institutional event in Clement Town. Supply the exact property, date and venue access instructions so the proposed installation and availability can be confirmed.',
      'Explore editorial portraits, personalised printed keepsakes and interactive experiences for destination events, corporate retreats and approved campaigns. Equipment purchase enquiries are handled separately from event rental.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Dehradun',
      text: 'For valley resorts, garden celebrations and hill-side receptions, match the experience to the venue and function timetable. An editorial magazine cover, elegant mirror portrait or compact instant-print keepsake can be considered according to access, sheltered space and guest preferences.',
    },
    corporate: {
      heading: 'Institutional and corporate events in Dehradun',
      text: 'For leadership offsites, corporate retreats, recognition days and academic or institutional events, choose the photographic output around the programme and approved event identity. Confirm venue permissions, guest participation and any capture or sharing restrictions.',
    },
    localContext: [
      {
        title: 'Doon Valley and resort celebrations',
        text: 'Discuss the actual function property, travel arrangements, vehicle access, protected installation position and guest output before choosing a booth.',
      },
      {
        title: 'Corporate retreats and institutional events',
        text: 'Agree organiser-approved photography areas, programme intervals, branding and participation requirements for conferences, retreats or campus functions.',
      },
      {
        title: 'Weather and hillside venue access',
        text: 'Confirm the approach route, unloading point, stable sheltered placement, suitable power and a covered alternative for outdoor or terrace venues.',
      },
    ],
    eventSlugs: ['weddings', 'corporate-events', 'brand-activations', 'private-celebrations', 'hospitality-events'],
    venueSetup: [
      'For a valley or hill-side resort, share the precise property address, venue-approved approach road, unloading point, stairs or lift dimensions and equipment movement restrictions.',
      'For lawns or terraces, confirm protected and level placement, reliable power, guest circulation and an alternative covered space if rain or wind makes the outdoor position unsuitable.',
      'For academic, institutional or corporate events, confirm organiser permissions, approved photography areas, operating slots and participant-sharing requirements.',
      'Where a setup relies on cloud processing or live sharing, discuss available venue connectivity, technical restrictions and any supported fallback before booking.',
    ],
    bookingNote: 'Include each function’s exact property, date, operating hours, guest count and venue access details, especially for resorts outside central Dehradun or venues near the hills.',
    productNotes: [
      { slug: '360-photo-booth', note: 'Movement-led video for sangeet or resort celebrations, subject to level sheltered flooring, suitable access and safe equipment clearances.' },
      { slug: 'magazine-photo-booth', note: 'Editorial cover portraits with personalised wedding stationery or approved leadership retreat artwork; confirm installation footprint and access.' },
      { slug: 'mirror-photo-booth', note: 'Full-length formal portraits for an indoor resort ballroom or elegant reception; confirm equipment route and clearance with the property.' },
      { slug: 'vintage-photo-booth', note: 'A characterful cabin for styled resort receptions or garden celebrations that offer suitable access, protected installation and sufficient space.' },
      { slug: 'ai-photo-booth', note: 'Interactive concepts for hospitality or sponsored institutional campaigns; discuss approved creative, guest permissions and connectivity requirements.' },
      { slug: 'dslr-photo-booth', note: 'Studio-style guest portraits for leadership retreats, institutional ceremonies, gala evenings and formal celebrations.' },
      { slug: 'instant-photo-booth', note: 'Portable printed keepsakes for destination wedding guests, welcome dinners and smaller celebration functions.' },
      { slug: 'strip-photo-booth', note: 'A classic strip-print experience for campus or company gatherings and family functions; discuss expected participation and print workflow.' },
      { slug: 'magnet-photo-booth', note: 'A portable personalised or branded souvenir for destination celebrations and hospitality campaigns; agree artwork and output quantities.' },
    ],
    faqs: [
      {
        q: 'How much does a photo booth rental cost in Dehradun?',
        a: 'The quote depends on booth selection, event dates, operating hours, guest count, artwork, deliverables and venue logistics. Select Dehradun and your preferred booth on the pricing page and share the destination schedule for a tailored quote.',
      },
      {
        q: 'Can I hire a photo booth for a destination wedding near Dehradun or Mussoorie?',
        a: 'Yes, enquiries are welcome for resort and destination weddings. For Mussoorie, Rishikesh or another property outside central Dehradun, share the precise address, dates and access details so availability and travel requirements can be confirmed individually.',
      },
      {
        q: 'Which photo booth suits a premium resort wedding in Dehradun?',
        a: 'A personalised magazine cover or mirror portrait can complement a formal reception, while an instant-print experience can provide a smaller keepsake station. Consider a vintage or video format only after confirming the property’s access, placement and clearances.',
      },
      {
        q: 'Will hill-side weather affect a photo booth setup?',
        a: 'Outdoor suitability depends on weather, safe and level placement, shelter, power and access. Discuss a protected position and an indoor or covered contingency with the event property before confirming the format.',
      },
      {
        q: 'Do you offer photo booth rentals around Rajpur Road, Mussoorie Road, Sahastradhara Road and Clement Town?',
        a: 'Yes, rental enquiries are welcome for venues in these areas. Share the full venue address, date, preferred experience and venue access instructions so logistics can be discussed.',
      },
      {
        q: 'Can a photo booth be hired for a corporate retreat or institutional event in Dehradun?',
        a: 'Yes, enquiries include leadership retreats, resort offsites, institutional ceremonies and campus programmes. Share the agenda, expected attendance, organiser permissions, branding and requested portrait or print output.',
      },
      {
        q: 'Can a photo booth be customised for a Dehradun resort or hospitality campaign?',
        a: 'Yes. Share the approved campaign branding, event location, audience and desired keepsake. A magazine portrait, studio photography experience, interactive concept or branded print may be considered based on the configuration and venue requirements.',
      },
      {
        q: 'Can event agencies discuss white-label destination photo booth arrangements?',
        a: 'Yes, share the planner or agency brief, client-facing presentation, approved artwork and any guest-sharing restrictions. White-label arrangements are subject to the agreed scope, property requirements and availability.',
      },
      {
        q: 'Can I purchase photo booth equipment in Dehradun?',
        a: 'Yes, equipment purchase enquiries are handled separately. Share your intended use, transport and storage needs, print or digital workflow and support requirements for a configuration-specific quote.',
      },
    ],
    nearby: ['chandigarh', 'delhi'],
    areas: ['Rajpur Road', 'Mussoorie Road', 'Sahastradhara Road', 'Clement Town'],
    image: null,
  },
  {
    slug: 'chandigarh',
    name: 'Chandigarh',
    state: 'Chandigarh (Union Territory)',
    seo: {
      title: 'Photo Booth Rental in Chandigarh',
      description: 'Hire premium photo booths in Chandigarh, Mohali and Panchkula for corporate events, brand activations and luxury weddings. Get a WhatsApp quote.',
      image: images.galleryCorporate,
    },
    tagline: 'Premium photo booth experiences for Chandigarh and the Tricity’s business events, launches and luxury weddings.',
    blurb: 'Tricity corporate gatherings, brand campaigns and wedding celebrations',
    intro: [
      'Explore photo booth rentals for a retail or business event around Sector 17, a hotel function in Sector 35, a company celebration in Mohali or a banquet reception in Panchkula. Share the precise event address and programme so availability, transport and venue requirements can be confirmed across the Tricity.',
      'Indian Booths offers event rental enquiries for editorial portraits, interactive campaigns and personalised keepsakes, with separate equipment purchase options for event and photography professionals.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Chandigarh',
      text: 'For a Punjabi-style wedding, a formal reception or a farmhouse celebration, match the booth to each function. A magazine cover or mirror portrait can suit a reception, a 360 video experience can suit a music-led evening where space allows, and instant prints can work for smaller family gatherings.',
    },
    corporate: {
      heading: 'Corporate and campus events in Chandigarh',
      text: 'For client events, employee celebrations, product launches and sponsored campus activities, choose a photo experience based on the event objectives, planned participation and approved corporate creative. Discuss the organiser’s photography and venue rules before confirming the configuration.',
    },
    localContext: [
      {
        title: 'Tricity corporate programmes',
        text: 'Coordinate the exact Chandigarh, Mohali or Panchkula location, guest programme, approved artwork, supplier access and requested portrait or print output.',
      },
      {
        title: 'Retail and campus activations',
        text: 'Confirm permitted visitor participation, sponsor artwork, venue permissions and guest queue or delivery requirements for the proposed campaign.',
      },
      {
        title: 'Wedding functions across different venues',
        text: 'Share the function calendar, property addresses and guest priorities. Discuss access, weather protection and equipment transportation between any separate venues.',
      },
    ],
    eventSlugs: ['corporate-events', 'brand-activations', 'weddings', 'private-celebrations', 'exhibitions'],
    venueSetup: [
      'For events anywhere in the Tricity, share the complete property address, supplier entrance, allocated operating area and access or breakdown windows.',
      'For retail, office and campus events, confirm organiser permissions, approved photography locations, artwork rules, safe power and visitor circulation.',
      'For farmhouse, lawn or other outdoor venues, confirm safe level flooring, shelter, power, equipment access and an appropriate weather contingency.',
      'For a multi-function wedding, provide the programme and separate locations so the required output, staff, transport and any relocation can be discussed.',
    ],
    bookingNote: 'Include the exact Chandigarh, Mohali or Panchkula property, event date, operating schedule, guest count and preferred experience with your enquiry.',
    productNotes: [
      { slug: '360-photo-booth', note: 'Movement-led video for sangeet, cocktail evenings and employee celebrations in an approved level space with safe operating clearances.' },
      {
        slug: 'magazine-photo-booth',
        note: 'Editorial cover portraits for corporate galas, sponsor campaigns and personalised wedding stationery; confirm artwork and setup footprint.',
      },
      { slug: 'mirror-photo-booth', note: 'Polished full-length portraits for elegant hotel receptions, company dinners and private celebrations.' },
      {
        slug: 'vintage-photo-booth',
        note: 'A characterful cabin for styled wedding venues and farmhouses, subject to suitable access, available space and protected placement.',
      },
      { slug: 'ai-photo-booth', note: 'Interactive portrait concepts for launches and sponsored campus activities; agree creative, guest permissions and any processing or connectivity needs.' },
      {
        slug: 'dslr-photo-booth',
        note: 'Studio-style portraits for corporate recognition events, client hospitality, award evenings and formal receptions.',
      },
      { slug: 'instant-photo-booth', note: 'Personalised instant prints for networking events, family gatherings and wedding functions where guests want a tangible keepsake.' },
      {
        slug: 'strip-photo-booth',
        note: 'A classic strip-print experience for campus, company or family celebrations; plan capacity around expected participation periods.',
      },
      {
        slug: 'magnet-photo-booth',
        note: 'A portable branded souvenir for exhibitions, retail campaigns and sponsored events; discuss the approved artwork and output quantities.',
      },
    ],
    faqs: [
      {
        q: 'How much does a photo booth rental cost in Chandigarh?',
        a: 'The quotation depends on the format, event duration, guest count, artwork, deliverables and venue logistics. Select Chandigarh and a booth on the pricing page, then share your complete event requirements for a tailored quote.',
      },
      {
        q: 'Do you offer photo booth rentals in Mohali and Panchkula as well as Chandigarh?',
        a: 'Yes. Rental enquiries cover events across the Tricity. Share the full property address, event date, venue access instructions and chosen experience so availability and logistics can be confirmed.',
      },
      {
        q: 'Can I hire a photo booth for a corporate event in Mohali or Chandigarh?',
        a: 'Yes, enquiries are welcome for client dinners, company celebrations, conferences and awards. Share your programme, attendance and desired branded or portrait output.',
      },
      {
        q: 'Can you customise a photo booth for a retail launch or campus sponsorship event?',
        a: 'Yes. Share the approved campaign artwork, venue permission, intended audience and desired print or digital output. A magazine cover, interactive portrait or branded keepsake can be considered subject to the selected configuration.',
      },
      {
        q: 'Which photo booth suits a luxury Punjabi wedding or sangeet?',
        a: 'A mirror or personalised magazine portrait can suit a formal reception. Consider a 360 video booth for a suitable dedicated music-led function, or instant prints for smaller family gatherings. Share each function’s schedule and venue for a suggested format.',
      },
      {
        q: 'Can a photo booth work at a farmhouse wedding around the Tricity?',
        a: 'Suitability depends on the actual venue, equipment access, sheltered and level placement, power, guest circulation and weather. Discuss the property and any indoor alternative with your planner before confirming the booth.',
      },
      {
        q: 'How should I plan photo booths for functions at different Chandigarh and Panchkula venues?',
        a: 'Share the exact function addresses, dates and operating hours, and discuss whether the same booth needs to move or separate formats are required. Transport and setup depend on the confirmed schedule and property instructions.',
      },
      {
        q: 'Can Tricity event agencies discuss white-label photo booth services?',
        a: 'Yes. Share your agency brief, client branding, approved artwork, media permissions and requested deliverables. White-label arrangements are subject to the agreed scope and event availability.',
      },
      {
        q: 'Can I buy a photo booth in Chandigarh instead of renting?',
        a: 'Yes. Equipment purchases are handled separately. Share your target events, storage and transport needs, desired portrait or print workflow and support requirements for a configuration-specific quotation.',
      },
    ],
    nearby: ['dehradun', 'delhi'],
    areas: ['Sector 17', 'Sector 35', 'Mohali', 'Panchkula'],
    image: null,
  },
  {
    slug: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    seo: {
      title: 'Photo Booth Rental in Mumbai',
      description: 'Hire premium photo booths in Mumbai for corporate events, brand activations and luxury weddings. Explore experiences, check pricing and request a WhatsApp quote.',
      image: images.pMagazine,
    },
    tagline: 'Editorial photo booth experiences for Mumbai’s corporate events, brand activations and luxury weddings.',
    blurb: 'Sea-facing venues, launches and gala evenings',
    intro: [
      'Explore photo booth rental for business events in BKC, studio or brand launches in Andheri, wedding celebrations in Juhu and formal gatherings in South Mumbai. Share the exact event address so that availability, transport, loading access and the proposed booth can be confirmed for your venue.',
      'Indian Booths brings a rental-first approach to portrait experiences, personalised print keepsakes and campaign-led installations, with separate equipment purchase enquiries for studios and event businesses.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Mumbai',
      text: 'For a hotel reception, club celebration or sea-facing wedding, match the booth to the décor and guest circulation. A magazine cover or mirror portrait can complement a formal reception, while an instant-print station can suit an intimate function. Confirm safe placement and weather protection for outdoor locations.',
    },
    corporate: {
      heading: 'Corporate events in Mumbai',
      text: 'For conferences, client galas, media launches and exhibition stands, choose a booth around the intended guest experience and approved creative. Discuss corporate artwork, throughput during programme breaks and on-site access with the organiser.',
    },
    localContext: [
      {
        title: 'Launches, galas and award nights',
        text: 'Brand launches and gala evenings put a premium on look and finish. Art-directed formats and polished portraits tend to suit these audiences.',
      },
      {
        title: 'Tight spaces and tight schedules',
        text: 'Check the actual stand or room dimensions, lift clearance, loading window and guest queue space before selecting a format.',
      },
      {
        title: 'Monsoon season',
        text: 'Rain can disrupt transport and exterior installations. Agree a protected, dry venue position and an appropriate setup buffer in advance.',
      },
    ],
    eventSlugs: ['brand-activations', 'corporate-events', 'weddings', 'hospitality-events'],
    venueSetup: [
      'Confirm the full venue address, reserved loading window, service lift dimensions and required organiser or building passes.',
      'For exhibition stands, share permitted floor space, display restrictions, power, network access and guest-queue layout.',
      'For clubs, rooftops and hotel venues, check the approved placement, access route, power supply and breakdown window.',
      'During monsoon or for exposed coastal locations, arrange sheltered installation, dry electrical access and a weather contingency.',
    ],
    bookingNote: 'Share the exact venue, event date and run of show, together with venue-approved loading and access instructions, before confirming your Mumbai booking.',
    productNotes: [
      {
        slug: '360-photo-booth',
        note: 'Movement-led video for launch parties or sangeet where the venue permits safe, level placement and clear space around the platform.',
      },
      {
        slug: 'magazine-photo-booth',
        note: 'An editorial portrait experience for fashion previews, gala dinners and personalised wedding covers; discuss artwork and installation footprint.',
      },
      { slug: 'mirror-photo-booth', note: 'Full-length portraits for formal receptions or client hospitality; confirm the equipment footprint and guest standing space.' },
      {
        slug: 'vintage-photo-booth',
        note: 'A characterful cabin for styled wedding celebrations or lifestyle events when loading access and floor space are suitable.',
      },
      { slug: 'ai-photo-booth', note: 'Interactive portrait concepts for campaign storytelling; discuss approved creative, sharing permissions and connectivity requirements.' },
      {
        slug: 'dslr-photo-booth',
        note: 'Controlled, studio-style portraits for conferences, client events, awards nights and fashion or beauty campaigns.',
      },
      {
        slug: 'instant-photo-booth',
        note: 'A physical keepsake for networking breaks, welcome events or intimate receptions where a more compact print configuration is appropriate.',
      },
      {
        slug: 'strip-photo-booth',
        note: 'A familiar strip-print experience for social gatherings; discuss print capacity around the event’s busiest periods.',
      },
      {
        slug: 'magnet-photo-booth',
        note: 'A branded take-home magnet for retail or exhibition campaigns; agree artwork, output quantity and stand participation flow.',
      },
    ],
    faqs: [
      {
        q: 'How much does a photo booth rental cost in Mumbai?',
        a: 'Pricing depends on the format, operating hours, guest volume, artwork, output and venue logistics. Select Mumbai and your preferred booth on the pricing page, then request a tailored quote for your event.',
      },
      {
        q: 'Do you offer corporate photo booths in BKC and South Mumbai?',
        a: 'Yes, enquiries are welcome for conferences, awards evenings, client events and corporate hospitality in both areas. Share the property or exhibition hall, date, schedule and approved branding so we can confirm availability and arrangements.',
      },
      {
        q: 'Can a photo booth be customised for a brand launch in Mumbai?',
        a: 'Yes. Discuss approved campaign assets, the intended experience and guest deliverables before choosing a format. Magazine covers, portrait templates and AI concepts can be explored according to the brief and configuration.',
      },
      {
        q: 'Which photo booth works for a luxury wedding in Mumbai?',
        a: 'A personalised magazine cover or mirror booth can suit a formal reception. Consider instant or strip prints for smaller functions and vintage or video experiences where the venue has the required access and space.',
      },
      {
        q: 'Can a photo booth fit in a smaller Mumbai venue?',
        a: 'Often, a compact portrait or print station can be considered. Share room measurements, guest standing space, access clearances and a floor plan before confirming the format.',
      },
      {
        q: 'What should I check for an exhibition or hotel load-in?',
        a: 'Ask the organiser about loading slots, vehicle access, service-lift measurements, passes, power, stand dimensions and setup or breakdown deadlines. Share the instructions before booking.',
      },
      {
        q: 'Can I book a photo booth for a sea-facing or outdoor Mumbai event?',
        a: 'Outdoor suitability depends on safe, level placement, protected equipment, power, wind and rain conditions, and venue approval. Arrange a covered or indoor alternative in case the planned position is unsuitable.',
      },
      {
        q: 'Can Mumbai event agencies discuss white-label photo booth services?',
        a: 'Yes. Share the agency brief, client-facing branding rules, media restrictions and delivery expectations. Any white-label arrangement is subject to the agreed scope and event availability.',
      },
      {
        q: 'Can I buy a photo booth in Mumbai instead of renting?',
        a: 'Yes, separate purchase enquiries are welcome. Share your intended commercial use, preferred workflow and equipment requirements for a configuration-specific quote.',
      },
    ],
    nearby: ['pune', 'ahmedabad'],
    areas: ['Andheri', 'BKC', 'Juhu', 'South Mumbai'],
    image: images.cityMumbai,
  },
  {
    slug: 'bengaluru',
    name: 'Bengaluru',
    state: 'Karnataka',
    seo: {
      title: 'Photo Booth Rental in Bengaluru',
      description: 'Hire premium photo booths in Bengaluru (Bangalore) for technology events, brand activations and luxury weddings. Explore booths and request a WhatsApp quote.',
      image: images.galleryCorporate,
    },
    tagline: 'Editorial portraits, interactive campaigns and luxury photo booth experiences for Bengaluru’s business events and weddings.',
    blurb: 'Technology conferences, product launches and garden weddings',
    intro: [
      'If you are planning a photo booth rental in Bengaluru (Bangalore), consider the actual event setting: a company campus in Whitefield, a startup gathering in Koramangala, a product showcase in HSR Layout or a hospitality event in Indiranagar. Share the exact address and event schedule to confirm installation and availability.',
      'Explore experiences for business portraits, creative brand campaigns and personalised wedding keepsakes. Event rental and equipment purchase enquiries are handled separately.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Bengaluru',
      text: 'Match a vintage cabin, elegant mirror portrait or personalised magazine cover to the reception design. For garden and courtyard functions, check shelter, level placement, guest circulation and equipment access. Printed keepsakes are an option for more intimate celebrations.',
    },
    corporate: {
      heading: 'Corporate events in Bengaluru',
      text: 'For a technology conference, founder event, company milestone or team offsite, select the format around the programme and requested output. Studio portraits, branded magazine covers or interactive concepts can be discussed alongside venue rules, delegate flow and technical requirements.',
    },
    localContext: [
      {
        title: 'Technology conferences and startup events',
        text: 'Agree the photographic output, approved campaign and participation windows for product demonstrations, delegate gatherings and employee milestones.',
      },
      {
        title: 'Digital output and connectivity',
        text: 'When a format depends on cloud processing or sharing, confirm usable network access, relevant restrictions, creative approvals and guest consent with the organiser.',
      },
      {
        title: 'Garden venues and offsite properties',
        text: 'Plan around actual travel and loading arrangements, sheltered space, dry level placement, safe power and any required changes between functions.',
      },
    ],
    eventSlugs: ['corporate-events', 'brand-activations', 'weddings', 'private-celebrations'],
    venueSetup: [
      'Share the exact venue address and approved setup and breakdown windows, allowing time for access and transport across the city.',
      'For technology campuses and offices, confirm organiser passes, service routes, equipment permissions and any protected or restricted photography areas.',
      'For cloud-dependent experiences, discuss available connectivity, the network’s access rules, permitted guest sharing and any supported fallback workflow.',
      'For lawns, courtyards or resorts, confirm safe power, sheltered and level placement, access clearances and a weather contingency.',
    ],
    bookingNote: 'Include the venue, date, operating schedule, approved creative and any venue-specific technical or access requirements with your Bengaluru rental enquiry.',
    productNotes: [
      { slug: '360-photo-booth', note: 'Movement-led video for company celebrations, launch evenings or wedding functions with approved level flooring and safe clearances.' },
      {
        slug: 'magazine-photo-booth',
        note: 'Editorial cover portraits for a company milestone, product reveal or personalised wedding theme; discuss approved artwork and installation space.',
      },
      { slug: 'mirror-photo-booth', note: 'Full-length portraits for formal receptions, hospitality events and elegant company dinners.' },
      {
        slug: 'vintage-photo-booth',
        note: 'A distinctive cabin for sheltered garden weddings, curated receptions or styled lifestyle events where the venue permits loading and placement.',
      },
      { slug: 'ai-photo-booth', note: 'Interactive portrait concepts for technology launches and campaigns; agree creative, guest permissions and any processing or connectivity needs.' },
      { slug: 'dslr-photo-booth', note: 'Studio-style portraits for founder events, delegate photography, recognition ceremonies and premium celebrations.' },
      { slug: 'instant-photo-booth', note: 'Printed keepsakes for team gatherings, networking events and relaxed wedding functions.' },
      { slug: 'strip-photo-booth', note: 'A classic strip-print experience for social evenings or family celebrations; discuss expected participation and print workflow.' },
      { slug: 'magnet-photo-booth', note: 'A portable branded souvenir for exhibition visitors and company celebrations; confirm artwork and agreed output quantities.' },
    ],
    faqs: [
      {
        q: 'How much does a photo booth rental cost in Bengaluru?',
        a: 'The price depends on the format, event duration, guest participation, artwork, deliverables and venue logistics. Select Bengaluru and a booth on the pricing page and share your requirements for a tailored quotation.',
      },
      {
        q: 'Can I hire a photo booth for a corporate or startup event in Bangalore?',
        a: 'Yes, enquiries are welcome for conferences, founder gatherings, product launches, annual days and awards. Share the programme, guest count, event location and branding requirements to discuss a configuration.',
      },
      {
        q: 'Do you cover events in Whitefield, Koramangala, HSR Layout and Indiranagar?',
        a: 'Yes, you can enquire for events in these areas. Confirm the exact property or campus, date, access requirements and preferred booth so availability and transport arrangements can be discussed.',
      },
      {
        q: 'Can a booth be customised for a technology launch or brand activation?',
        a: 'Discuss the campaign brief and approved artwork. An editorial cover, studio portrait, AI concept or branded keepsake may suit the objective, depending on the chosen configuration and venue conditions.',
      },
      {
        q: 'What if my Bengaluru event relies on live sharing or AI processing?',
        a: 'Confirm venue connectivity and network permissions before booking. Discuss the planned processing and guest-sharing workflow, including any available offline or later-delivery option for the selected configuration.',
      },
      {
        q: 'Can I rent a photo booth for a garden wedding in Bengaluru?',
        a: 'Yes. A vintage, mirror or magazine experience can suit a garden-inspired or formal reception. Check the space, access, level sheltered placement, safe power and a covered alternative before choosing the format.',
      },
      {
        q: 'Can I hire a photo booth for a company offsite outside Bengaluru?',
        a: 'Share the exact resort or event property, date, programme, loading arrangements and planned operating hours. Availability and any travel requirements can then be confirmed for that specific location.',
      },
      {
        q: 'Can event agencies discuss white-label services and guest data requirements?',
        a: 'Yes. Share the approved agency brief, client-facing branding rules, consent and file-delivery requirements. White-label arrangements and the relevant workflow are subject to the agreed scope and availability.',
      },
      {
        q: 'Can I buy a photo booth in Bengaluru for my business?',
        a: 'Yes, separate purchase enquiries are welcome. Share your intended use, transport, portrait or printing workflow and required support for a configuration-specific quotation.',
      },
    ],
    nearby: ['hyderabad', 'pune'],
    areas: ['Indiranagar', 'Koramangala', 'Whitefield', 'HSR Layout'],
    image: images.cityBengaluru,
  },
  {
    slug: 'ahmedabad',
    name: 'Ahmedabad',
    state: 'Gujarat',
    seo: {
      title: 'Photo Booth Rental in Ahmedabad',
      description: 'Hire premium photo booths in Ahmedabad for dealer meets, corporate events, brand activations and luxury weddings. Explore pricing and get a WhatsApp quote.',
      image: images.rental,
    },
    tagline: 'Premium photo experiences for Ahmedabad’s business gatherings, festival campaigns and luxury wedding celebrations.',
    blurb: 'Dealer meets, festival campaigns and multi-function weddings',
    intro: [
      'Plan a photo booth rental for a business event along SG Highway, a client gathering in Prahlad Nagar, a wedding celebration in Bopal or a brand or private event in Satellite. Share the exact property, dates and event programme so that installation requirements and availability can be confirmed.',
      'Indian Booths offers editorial portraits, interactive photo experiences and personalised keepsakes for event rentals, with separate equipment purchase enquiries for event and photography businesses.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Ahmedabad',
      text: 'For multi-function Gujarati weddings, discuss the appropriate format for the mehendi, garba or sangeet and reception. A magazine cover or mirror portrait can complement formal celebrations, while print experiences can suit smaller family functions. Confirm the venue layout, timing and guest preferences for each booked function.',
    },
    corporate: {
      heading: 'Corporate events in Ahmedabad',
      text: 'For dealer meets, company anniversaries, awards and client events, match the portrait or printed takeaway to the programme and corporate identity. Confirm branding approval, visitor participation peaks and the organiser’s setup requirements.',
    },
    localContext: [
      {
        title: 'Dealer meets and company celebrations',
        text: 'Agree the corporate artwork, portrait or take-home output and operating periods around the actual business event schedule.',
      },
      {
        title: 'Navratri and sponsored festival campaigns',
        text: 'Plan guest participation around the performance schedule, with approved branding, suitable placement away from dance areas and a defined print or digital workflow.',
      },
      {
        title: 'Multi-function weddings and private events',
        text: 'Share the individual function timetable, venue addresses, guest numbers and artwork requirements. Confirm any transport, relocation and weather-protection needs.',
      },
    ],
    eventSlugs: ['corporate-events', 'brand-activations', 'weddings', 'private-celebrations'],
    venueSetup: [
      'For business hotels, exhibition spaces and festival events, confirm supplier access, loading times, permitted power and footprint, queue layout and organiser branding guidelines.',
      'For garba or other music-led programmes, keep the installation and guest queue separate from performance spaces, circulation routes and venue exits.',
      'For lawns, farmhouses or terraces, confirm safe, level flooring, access clearance, shelter, power and a weather contingency with the venue.',
      'For multi-function bookings, share the individual dates, locations and operating schedule, and agree any requested changes in format, artwork or equipment relocation.',
    ],
    bookingNote: 'Share the exact event property, date or festival schedule, attendance, preferred booth and approved artwork. Confirm requirements separately for any wedding functions at different venues.',
    productNotes: [
      {
        slug: '360-photo-booth',
        note: 'Movement-led video for garba, sangeet and celebration campaigns where a dedicated level space with safe operating clearances is available.',
      },
      {
        slug: 'magazine-photo-booth',
        note: 'Editorial portraits with approved dealer-meet, milestone, sponsor or wedding cover artwork; discuss the installation footprint.',
      },
      { slug: 'mirror-photo-booth', note: 'Polished full-length portraits for formal receptions, company galas and premium family occasions.' },
      {
        slug: 'vintage-photo-booth',
        note: 'A distinctive cabin for a styled wedding venue or farmhouse, subject to transport access, suitable floor space and protected placement.',
      },
      {
        slug: 'ai-photo-booth',
        note: 'Interactive portrait concepts for launches and sponsored campaigns; confirm artwork, guest permissions and any processing or sharing requirements.',
      },
      { slug: 'dslr-photo-booth', note: 'Studio-style portraits for dealer gatherings, recognition events, anniversary dinners and wedding celebrations.' },
      { slug: 'instant-photo-booth', note: 'Personalised printed keepsakes for networking, wedding functions or smaller family gatherings.' },
      { slug: 'strip-photo-booth', note: 'A classic print format for social or festival events; agree print capacity for the planned participation peaks.' },
      { slug: 'magnet-photo-booth', note: 'A portable branded souvenir for trade exhibitions, retail promotions and festival campaigns; discuss artwork and output quantities.' },
    ],
    faqs: [
      {
        q: 'How much does a photo booth rental cost in Ahmedabad?',
        a: 'Pricing depends on the selected booth, dates, operating schedule, guest participation, custom artwork, output and venue logistics. Select Ahmedabad and a booth on the pricing page, then share your event requirements for a tailored quote.',
      },
      {
        q: 'Can I hire a photo booth for a dealer meet or annual company event in Ahmedabad?',
        a: 'Yes. Rental enquiries are welcome for dealer meetings, conferences, company milestones and recognition events. Share the programme, guest count, event property and approved corporate artwork.',
      },
      {
        q: 'Do you offer photo booth rentals around SG Highway, Prahlad Nagar, Bopal and Satellite?',
        a: 'Yes, you can enquire for events in these areas. Provide the exact venue, date, access instructions and preferred experience so availability and transport can be confirmed.',
      },
      {
        q: 'Can I customise a photo booth for a Navratri or sponsored garba event?',
        a: 'Yes, discuss the sponsor creative, intended guest experience, operating periods and output requirements. Confirm a dedicated placement and queue area away from the dance floor and circulation routes.',
      },
      {
        q: 'Which photo booth is best for a multi-day Gujarati wedding in Ahmedabad?',
        a: 'Consider a mirror or magazine portrait for the reception, 360 video for a suitable music-led function and instant prints for smaller gatherings. The choice depends on each function’s layout, schedule, access and preferred guest keepsake.',
      },
      {
        q: 'Can a photo booth work on a rooftop, terrace or farmhouse?',
        a: 'Suitability depends on the precise property, permitted equipment access, sheltered level placement, safe power, wind and weather conditions. Confirm an alternative covered setup if needed before booking.',
      },
      {
        q: 'Can I book a photo booth for wedding functions across Ahmedabad and Gandhinagar?',
        a: 'Yes, enquiries can include functions in both cities. Share each venue address, event date and operating schedule so transport and any equipment relocation can be discussed. For a Gandhinagar-only event, select Gandhinagar as your location.',
      },
      {
        q: 'Can Ahmedabad event agencies discuss white-label photo booth services?',
        a: 'Yes, share the client-facing branding, approved creative, any media or sharing restrictions and desired output. White-label arrangements are subject to the agreed scope and event availability.',
      },
      {
        q: 'Can I buy a photo booth in Ahmedabad instead of renting?',
        a: 'Yes. Equipment purchase enquiries are separate from event rental. Describe your intended commercial use, transport, print or digital needs and support requirements for a configuration-specific quote.',
      },
    ],
    nearby: ['gandhinagar', 'udaipur', 'mumbai'],
    areas: ['SG Highway', 'Prahlad Nagar', 'Bopal', 'Satellite'],
    image: null,
  },
  {
    slug: 'gandhinagar',
    name: 'Gandhinagar',
    state: 'Gujarat',
    seo: {
      title: 'Photo Booth Rental in Gandhinagar',
      description: 'Hire premium photo booths in Gandhinagar for GIFT City events, conventions, exhibitions and luxury weddings. Compare booths and request a WhatsApp quote.',
      image: images.galleryCorporate,
    },
    tagline: 'Premium photo booth experiences for Gandhinagar’s business summits, institutional events, exhibitions and luxury receptions.',
    blurb: 'Financial-services gatherings, summits and elegant receptions',
    intro: [
      'Explore photo booth rentals for a corporate gathering in GIFT City, a company event in Infocity, an institutional ceremony in Sector 11 or a wedding celebration in Kudasan. Share the precise event venue and programme so access, setup and availability can be confirmed.',
      'Indian Booths offers event rental enquiries for editorial portraits, interactive campaigns and personalised printed keepsakes. Equipment purchases are handled separately for event and photography professionals.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Gandhinagar',
      text: 'For a formal banquet reception, garden wedding or private family function, discuss the format around the venue, guest experience and creative design. A mirror or magazine portrait can suit a formal celebration, with a vintage or instant-print experience considered where space and access allow.',
    },
    corporate: {
      heading: 'Convention and institutional events in Gandhinagar',
      text: 'For business summits, financial-services events, institutional ceremonies and exhibitions, match the output to the delegate programme and approved event identity. Confirm organiser permissions, participation peaks, supplier access and delivery requirements.',
    },
    localContext: [
      {
        title: 'Financial-services and business events',
        text: 'For client receptions, business forums or leadership gatherings, select the guest portrait or keepsake around the programme and any photography restrictions.',
      },
      {
        title: 'Exhibitions and institutional programmes',
        text: 'Confirm the approved stand or room allocation, supplier permissions, sponsor artwork, event operating windows and the applicable guest-sharing workflow.',
      },
      {
        title: 'Gandhinagar and Ahmedabad event logistics',
        text: 'If functions span both cities, share the precise properties and schedules separately. Confirm transport, access and any requested equipment moves before booking.',
      },
    ],
    eventSlugs: ['corporate-events', 'exhibitions', 'weddings', 'private-celebrations'],
    venueSetup: [
      'For institutional and corporate properties, provide organiser-approved supplier access requirements, permitted capture areas, power arrangements and the precise event programme.',
      'For multi-day exhibitions, share stand dimensions, organiser rules, permitted branding, visitor-flow plan, loading slots and daily operating periods.',
      'For digital or cloud-dependent experiences, confirm suitable connectivity, guest permissions and any supported fallback or later-delivery workflow with the organiser.',
      'For hotel, garden or banquet receptions, confirm the approved position, safe power, level protected placement, equipment access and any relocation or weather contingency.',
    ],
    bookingNote: 'Include the precise Gandhinagar venue or exhibition hall, event dates, delegate or guest numbers, approved artwork and any organiser access or photography instructions with your enquiry.',
    productNotes: [
      {
        slug: '360-photo-booth',
        note: 'Movement-led video for gala evenings or private celebrations when the organiser permits a dedicated level space and safe operating clearances.',
      },
      {
        slug: 'magazine-photo-booth',
        note: 'Editorial cover portraits for summit themes, corporate recognition and personalised wedding artwork; confirm the approved installation footprint.',
      },
      { slug: 'mirror-photo-booth', note: 'Formal full-length portraits for corporate hospitality, elegant banquets and wedding receptions.' },
      {
        slug: 'vintage-photo-booth',
        note: 'A styled cabin for premium celebrations where venue access, floor area and protected placement are suitable.',
      },
      { slug: 'ai-photo-booth', note: 'Interactive portrait concepts for sponsored showcases and innovation exhibitions; discuss approved creative, processing and guest permissions.' },
      { slug: 'dslr-photo-booth', note: 'Studio-style delegate, recognition and formal reception portraits; agree the proposed treatment and capture permissions.' },
      { slug: 'instant-photo-booth', note: 'Printed visitor or delegate keepsakes for networking intervals, institutional functions and intimate celebrations.' },
      { slug: 'strip-photo-booth', note: 'A classic strip-print experience for social receptions or campus events; plan operating periods and print capacity around the audience.' },
      { slug: 'magnet-photo-booth', note: 'A branded take-home souvenir for exhibition visitors and sponsorship campaigns; agree artwork and output quantities.' },
    ],
    faqs: [
      {
        q: 'How much does a photo booth rental cost in Gandhinagar?',
        a: 'The price depends on the booth, dates, operating periods, delegate or guest volume, artwork, output and venue arrangements. Select Gandhinagar and your preferred format on the pricing page, then share your programme for a tailored quote.',
      },
      {
        q: 'Can I hire a photo booth for a business event in GIFT City?',
        a: 'Yes, rental enquiries are welcome for financial-services gatherings, company celebrations and conferences in GIFT City. Provide the exact property, dates, audience, access requirements and any restrictions on photography.',
      },
      {
        q: 'Can I book a photo booth for a multi-day exhibition in Gandhinagar?',
        a: 'Yes. Share the hall or pavilion, stand layout, dates, daily operating windows, expected participation and sponsor artwork. The proposed configuration and availability depend on organiser requirements and agreed output.',
      },
      {
        q: 'Do you support institutional or academic events in Gandhinagar?',
        a: 'You can enquire for recognition events, ceremonies, networking gatherings and campus programmes. Share the approved event brief, vendor instructions and photography permissions so a suitable experience can be discussed.',
      },
      {
        q: 'Which photo booths work for a luxury wedding in Gandhinagar?',
        a: 'Mirror and personalised magazine portraits can suit formal receptions. A vintage cabin or instant-print experience may suit a styled venue or family function, subject to access, space and protected placement.',
      },
      {
        q: 'What should I check before booking a convention or exhibition photo booth?',
        a: 'Ask the organiser for approved stand dimensions, supplier passes, loading and breakdown times, available power, branding rules and photography permissions. Share that guidance along with the planned guest output.',
      },
      {
        q: 'Can I book photo booths for functions in both Gandhinagar and Ahmedabad?',
        a: 'Yes, enquiries can cover functions in both cities. Provide each venue address, date and operating period so transport and any relocation requirements can be discussed. For an Ahmedabad-only event, select Ahmedabad as your event location.',
      },
      {
        q: 'Can event agencies discuss white-label exhibition photo booth services?',
        a: 'Yes. Share the sponsor or agency brief, approved client-facing identity, any guest-sharing restrictions and requested output. White-label arrangements are subject to the confirmed scope and availability.',
      },
      {
        q: 'Can I purchase photo booth equipment in Gandhinagar?',
        a: 'Yes, equipment purchase enquiries are separate from event rental. Describe your target events, intended print or digital workflow, transport needs and support requirements for a tailored equipment quotation.',
      },
    ],
    nearby: ['ahmedabad', 'udaipur'],
    areas: ['GIFT City', 'Infocity', 'Sector 11', 'Kudasan'],
    image: null,
  },
  {
    slug: 'pune',
    name: 'Pune',
    state: 'Maharashtra',
    seo: {
      title: 'Photo Booth Rental in Pune',
      description: 'Hire premium photo booths in Pune for corporate events, IT park celebrations, brand activations and luxury weddings. Explore formats and get a WhatsApp quote.',
      image: images.galleryCorporate,
    },
    tagline: 'Premium photo experiences for Pune’s corporate celebrations, interactive brand campaigns and luxury weddings.',
    blurb: 'Corporate events, technology showcases and resort weddings',
    intro: [
      'Plan a photo booth rental for a company event in Hinjewadi, a business gathering in Baner, a campaign in Viman Nagar or a reception in Koregaon Park. Share your exact venue, including any resort outside the city, so availability, travel and installation requirements can be confirmed.',
      'Explore photo experiences for corporate programmes, custom activations and wedding keepsakes. Indian Booths offers event rental enquiries and a separate equipment purchase option for event professionals.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Pune',
      text: 'For hotel receptions, garden weddings and resort celebrations, consider a mirror portrait, editorial magazine cover or printed keepsake. Share the planned function spaces and confirm shelter, safe access and guest circulation before choosing a larger setup.',
    },
    corporate: {
      heading: 'Corporate and campus events in Pune',
      text: 'For annual days, company conferences, dealer meets and campus sponsorship events, discuss the desired guest output and programme timings. DSLR portraits, magazine covers, interactive AI concepts and portable print keepsakes can serve different objectives.',
    },
    localContext: [
      {
        title: 'IT parks and workplace celebrations',
        text: 'Plan a photo experience around group sizes and employee activity windows. Confirm vendor entry, workplace photography permissions and equipment access with the organiser.',
      },
      {
        title: 'Business exhibitions and sponsored events',
        text: 'Discuss campaign approvals, stand dimensions and participant throughput for trade shows, product showcases and campus sponsorships.',
      },
      {
        title: 'Resort and garden celebrations',
        text: 'Share the full property address, function timetable and any access or weather limitations when planning a garden ceremony, reception or corporate offsite.',
      },
    ],
    eventSlugs: ['corporate-events', 'brand-activations', 'weddings', 'private-celebrations'],
    venueSetup: [
      'For IT parks, campuses and industrial venues, confirm organiser permissions, vendor entry, authorised photography areas and any applicable site safety rules.',
      'Share the exact room or stand dimensions, safe guest circulation, power supply and usable venue connectivity if the chosen format requires it.',
      'For a resort or venue outside Pune, confirm the access road, unloading point, equipment route, level sheltered space and rain contingency.',
      'Discuss the operating timetable, setup and breakdown windows, any planned relocation and print or digital deliverables before confirming the booking.',
    ],
    bookingNote: 'Share the precise venue location, event date and programme, including any campus access instructions or resort logistics, with your Pune rental enquiry.',
    productNotes: [
      { slug: '360-photo-booth', note: 'Movement-led video for launch parties, employee celebrations or sangeet when level flooring and safe equipment clearances can be provided.' },
      {
        slug: 'magazine-photo-booth',
        note: 'An editorial portrait with personalised company milestone, sponsor or wedding cover artwork; confirm the approved installation space.',
      },
      { slug: 'mirror-photo-booth', note: 'A polished full-length portrait option for formal receptions, hospitality functions and company dinners.' },
      {
        slug: 'vintage-photo-booth',
        note: 'A characterful cabin for garden-inspired receptions or styled events, subject to protected placement and suitable loading access.',
      },
      {
        slug: 'ai-photo-booth',
        note: 'Interactive portrait concepts for technology showcases and sponsored campaigns; discuss approved creative, processing and guest permissions.',
      },
      { slug: 'dslr-photo-booth', note: 'Studio-style portraits for recognition ceremonies, dealer gatherings, corporate conferences and premium celebrations.' },
      { slug: 'instant-photo-booth', note: 'Portable printed keepsakes for team celebrations, welcome dinners and smaller wedding functions.' },
      { slug: 'strip-photo-booth', note: 'A classic strip-print format for social gatherings or campus events; plan capacity around peak participation windows.' },
      {
        slug: 'magnet-photo-booth',
        note: 'A campaign or sponsor-branded take-home magnet for exhibitions and visitor experiences; discuss agreed artwork and print volumes.',
      },
    ],
    faqs: [
      {
        q: 'How much does a photo booth rental cost in Pune?',
        a: 'The quote depends on booth selection, event duration, guest volume, requested creative, deliverables and the exact venue. Select Pune and your preferred booth on the pricing page, then request a personalised quotation.',
      },
      {
        q: 'Can I hire a photo booth for an IT company annual day in Pune?',
        a: 'Yes, enquiries are welcome for recognition events, team celebrations, conferences and offsites. Share your company event schedule, guest numbers, venue instructions and desired output so we can discuss the right configuration.',
      },
      {
        q: 'Do you cover corporate events in Hinjewadi and Baner?',
        a: 'Yes, you can enquire for events in both areas. Share the exact campus, office or event property and confirm vendor entry, loading access and photography permissions with the organiser.',
      },
      {
        q: 'Can a photo booth be branded for a technology launch or sponsored campus festival?',
        a: 'Yes. Share the approved sponsor or company artwork, audience and participation objectives. An editorial cover, portrait template, AI concept or branded keepsake can be discussed according to the configuration and venue rules.',
      },
      {
        q: 'Which photo booths suit luxury weddings and resort receptions near Pune?',
        a: 'Mirror and personalised magazine portraits can complement formal receptions. Vintage or instant-print experiences can be considered for other functions, depending on the available space, access, weather protection and required output.',
      },
      {
        q: 'How do I plan a photo booth for a resort or offsite outside Pune?',
        a: 'Provide the property address, travel and setup arrangements, programme, equipment access, reliable power and a protected installation position. Availability and transport requirements depend on the exact venue.',
      },
      {
        q: 'How much print capacity should I plan for a Pune campus or corporate event?',
        a: 'Share expected participation, operating hours and when the busiest sessions will occur. Capacity depends on the chosen print format and workflow, so discuss the required output and configuration before the event.',
      },
      {
        q: 'Can event agencies discuss white-label photo booth arrangements in Pune?',
        a: 'Yes. Share your client-facing branding requirements, approved artwork, media or sharing restrictions and requested deliverables. The arrangement is subject to the agreed scope and availability.',
      },
      {
        q: 'Can I purchase a photo booth in Pune instead of renting one?',
        a: 'Yes. Equipment purchase enquiries are handled separately. Share your intended commercial use, preferred workflow, transport or storage needs and support requirements for a configuration-specific quote.',
      },
    ],
    nearby: ['mumbai', 'bengaluru'],
    areas: ['Baner', 'Viman Nagar', 'Koregaon Park', 'Hinjewadi'],
    image: images.cityPune,
  },
  {
    slug: 'bhopal',
    name: 'Bhopal',
    state: 'Madhya Pradesh',
    seo: {
      title: 'Photo Booth Rental in Bhopal',
      description: 'Hire premium photo booths in Bhopal for corporate events, institutional ceremonies, brand activations and lakeside weddings. Request a WhatsApp quote.',
      image: images.galleryCorporate,
    },
    tagline: 'Premium photo booth experiences for Bhopal’s corporate gatherings, institutional events and luxury wedding celebrations.',
    blurb: 'Institutional events, business exhibitions and lakeside receptions',
    intro: [
      'Explore photo booth rentals for a business event in MP Nagar, a private reception in Arera Colony, a wedding celebration around Kolar Road or a hospitality event in Shahpura. Share the precise property, event date and venue instructions so availability and installation requirements can be confirmed.',
      'Indian Booths offers event rental enquiries for formal portraits, branded experiences and personalised wedding keepsakes, with separate equipment purchase enquiries for event and photography businesses.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Bhopal',
      text: 'For a lake-view reception, banquet wedding or heritage-inspired family celebration, select a format around the venue design and guest experience. A magazine cover or mirror portrait can suit formal celebrations, while an instant-print keepsake may suit a smaller function. Confirm suitable sheltered placement for outdoor venues.',
    },
    corporate: {
      heading: 'Institutional and corporate events in Bhopal',
      text: 'For conferences, organisational ceremonies, company milestones and awards, select the portrait or printed output around the programme and authorised event identity. Discuss venue permissions, photography restrictions, guest flow and the requested deliverables.',
    },
    localContext: [
      {
        title: 'Institutional and organisational programmes',
        text: 'Confirm organiser-approved photography areas, supplier access instructions, portrait or print output and operating intervals for formal ceremonies and conferences.',
      },
      {
        title: 'Regional exhibitions and hospitality campaigns',
        text: 'Plan approved campaign artwork, the permitted booth footprint, visitor participation and any digital sharing or print delivery requirements.',
      },
      {
        title: 'Lakeside and garden celebrations',
        text: 'Confirm a sheltered, dry and level installation area, equipment access, safe power and an alternative covered position with the property team.',
      },
    ],
    eventSlugs: ['corporate-events', 'brand-activations', 'weddings', 'private-celebrations', 'hospitality-events'],
    venueSetup: [
      'For institutional events and conferences, provide organiser-approved access requirements, permitted capture areas, operating periods and the exact event property.',
      'For exhibitions or retail campaigns, share the allocated footprint, signage rules, loading windows, power and guest queue layout.',
      'For garden, courtyard or lakeside venues, confirm dry sheltered placement, safe power, level flooring, equipment access and a wind or rain contingency.',
      'Discuss expected guest participation, print or digital deliverables, network requirements if applicable, and approved sharing instructions before confirming the setup.',
    ],
    bookingNote: 'Share the exact Bhopal venue, date, event programme, guest count and any organiser photography, access or weather-protection requirements with your rental enquiry.',
    productNotes: [
      { slug: '360-photo-booth', note: 'Movement-led video for celebration evenings or brand experiences where the venue permits level flooring and safe operating clearances.' },
      {
        slug: 'magazine-photo-booth',
        note: 'Editorial cover portraits for approved institutional milestones, campaign artwork and personalised wedding reception designs.',
      },
      {
        slug: 'mirror-photo-booth',
        note: 'Formal full-length portraits for indoor banquet receptions, company dinners and hospitality events; confirm protected placement.',
      },
      { slug: 'vintage-photo-booth', note: 'A characterful cabin for garden-inspired, heritage-style or styled reception venues with suitable access and shelter.' },
      { slug: 'ai-photo-booth', note: 'Interactive portrait concepts for campaigns, exhibitions or institutional showcases; confirm approved creative, guest permissions and connectivity.' },
      {
        slug: 'dslr-photo-booth',
        note: 'Studio-style portraits for institutional ceremonies, business conferences, recognition events and formal family celebrations.',
      },
      { slug: 'instant-photo-booth', note: 'Instant printed keepsakes for delegates, welcome events and visiting wedding guests; discuss the expected print workflow.' },
      { slug: 'strip-photo-booth', note: 'A familiar strip-print experience for family or institutional celebrations; agree participation windows and print capacity.' },
      { slug: 'magnet-photo-booth', note: 'A portable branded or personalised souvenir for regional exhibitions, hospitality campaigns and travelling wedding guests.' },
    ],
    faqs: [
      {
        q: 'How much does a photo booth rental cost in Bhopal?',
        a: 'The quote depends on booth type, event dates, guest participation, operating duration, requested creative, output and venue requirements. Select Bhopal and your chosen booth on the pricing page, then share the event programme for a tailored quotation.',
      },
      {
        q: 'Can I rent a photo booth for a corporate conference or institutional ceremony in Bhopal?',
        a: 'Yes, enquiries are welcome for conferences, recognitions, company events and institutional programmes. Share the actual venue, audience, programme, organiser access instructions and photography permissions.',
      },
      {
        q: 'Do you cover MP Nagar, Arera Colony, Kolar Road and Shahpura?',
        a: 'Yes, rental enquiries are welcome for venues in these areas. Provide the full property address, date, preferred booth and access details to discuss availability and transport arrangements.',
      },
      {
        q: 'Can a Bhopal photo booth be customised for a regional exhibition or brand launch?',
        a: 'Yes. Share the brand or sponsor guidelines, stand or event layout, intended audience and desired output. A magazine cover, portrait concept or branded print keepsake can be considered according to the chosen configuration and venue rules.',
      },
      {
        q: 'Which photo booth suits a premium lakeside wedding in Bhopal?',
        a: 'Consider a mirror or personalised magazine portrait for a formal reception, a vintage cabin if there is suitable protected space, or instant and magnet prints for portable guest keepsakes. Confirm the property’s placement and weather-protection arrangements.',
      },
      {
        q: 'Will moisture or wind affect a lakeside photo booth setup?',
        a: 'An exposed outdoor position may be unsuitable for equipment or print media. Confirm a dry, protected, level location, safe power and a covered alternative with your venue before selecting an experience.',
      },
      {
        q: 'What should I check before booking an institutional event photo booth?',
        a: 'Ask the organiser about approved supplier entry, equipment access, photography permissions, artwork approvals, event schedule and media-sharing requirements. Share those details along with the venue and guest count.',
      },
      {
        q: 'Can Bhopal event agencies discuss white-label photo booth services?',
        a: 'Yes. Share the approved agency or client-facing brand identity, event brief, permission or sharing limits and required deliverables. White-label arrangements are subject to the agreed scope and event availability.',
      },
      {
        q: 'Can I purchase photo booth equipment in Bhopal?',
        a: 'Yes, equipment purchase enquiries are handled separately. Describe your intended event mix, preferred print or digital workflow, transport and support requirements for a configuration-specific quotation.',
      },
    ],
    nearby: ['jaipur', 'ahmedabad'],
    areas: ['Arera Colony', 'MP Nagar', 'Kolar Road', 'Shahpura'],
    image: null,
  },
  {
    slug: 'faridabad',
    name: 'Faridabad',
    state: 'Haryana',
    seo: {
      title: 'Photo Booth Rental in Faridabad',
      description: 'Premium photo booth rentals in Faridabad for company events, dealer meets, exhibitions and luxury weddings. Compare experiences and get a WhatsApp quote.',
      image: images.intro,
    },
    tagline: 'Premium photo experiences for company recognition events, brand activations and luxury weddings in Faridabad. Explore your options and request a personalised quote on WhatsApp.',
    blurb: 'Industrial firms, crafts fairs and family celebrations',
    intro: [
      'Faridabad’s manufacturing and trading businesses, city banquet venues and event settings around Surajkund Road call for different experiences. Share the exact venue, schedule and access requirements when planning a photo booth rental.',
      'Indian Booths offers photo booth rental enquiries for Faridabad corporate events, exhibitions and weddings. Compare the experiences based on your guests, available space and preferred output; equipment purchase enquiries are also welcome.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Faridabad',
      text: 'Weddings and community celebrations in Faridabad take place in banquet halls and community spaces, often with large guest lists and mixed ages. Strip and instant booths are simple for everyone to use, a mirror or magazine booth adds polish to receptions, and a 360 booth suits music-led evenings with floor space.',
    },
    corporate: {
      heading: 'Corporate and industrial events in Faridabad',
      text: 'Manufacturing and trading firms host annual days, dealer meets and awards. DSLR and magazine booths suit recognition portraits, while instant and magnet booths can provide take-home keepsakes at approved exhibition stalls.',
    },
    localContext: [
      {
        title: 'Industrial and trading firms',
        text: 'Manufacturing and trading companies host annual days, awards and dealer meets, where branded outputs and quick sessions work well.',
      },
      {
        title: 'Crafts fairs and exhibitions',
        text: 'For fairs and exhibitions around Surajkund, stall activations need suitable footprints, approved branding and the organiser’s consent.',
      },
      {
        title: 'Weddings and community events',
        text: 'Banquet halls and community spaces host weddings and festivals, often with large guest lists and mixed age groups.',
      },
    ],
    eventSlugs: ['corporate-events', 'brand-activations', 'exhibitions', 'weddings', 'private-celebrations'],
    venueSetup: [
      'For fairs and exhibitions, request organiser guidelines on space, power and branding early.',
      'Factory or industrial venues may need safety inductions; share requirements ahead of the date.',
      'For banquet venues and industrial campuses, confirm the unloading point, access permissions, designated event area and suitable power before confirming the format.',
    ],
    bookingNote: 'For factory or fair venues, share safety requirements or organiser guidelines with your enquiry.',
    productNotes: [
      {
        slug: '360-photo-booth',
        note: 'A high-energy option for weddings and company celebrations with space for the platform.',
      },
      {
        slug: 'magazine-photo-booth',
        note: 'A custom cover suits dealer meets, awards and weddings, turning each photo into a branded keepsake.',
      },
      { slug: 'mirror-photo-booth', note: 'An elegant interactive piece for reception evenings in banquet halls.' },
      { slug: 'vintage-photo-booth', note: 'A classic cabin suits larger banquet venues and community events.' },
      { slug: 'ai-photo-booth', note: 'A talking point for company events and youth-oriented gatherings.' },
      { slug: 'dslr-photo-booth', note: 'High-quality portraits for company awards and annual days.' },
      {
        slug: 'instant-photo-booth',
        note: 'Printed photographs offer a tangible keepsake for dealer meets, family celebrations and approved exhibition stalls.',
      },
      { slug: 'strip-photo-booth', note: 'A simple, familiar format for weddings and community events.' },
      { slug: 'magnet-photo-booth', note: 'A distinctive giveaway for fairs and brand stands.' },
    ],
    faqs: [
      {
        q: 'How much does a photo booth rental cost in Faridabad?',
        a: 'The quotation depends on the chosen booth, event hours, venue, estimated participation, custom artwork and print or digital outputs. Choose Faridabad and your preferred booth in the pricing selector, or share your event requirements on WhatsApp for a tailored quote.',
      },
      {
        q: 'Which photo booth is suitable for a luxury wedding in Faridabad?',
        a: 'A mirror booth can complement a formal banquet reception, a magazine booth can create personalised editorial portraits, and a vintage or strip booth can suit the décor or keepsake preferences. Share the venue and schedule to discuss availability and the appropriate setup.',
      },
      {
        q: 'Can you customise the booth for a company dealer meet or product launch?',
        a: 'We can discuss logo artwork, brand colours, approved covers and compatible print or digital templates for the selected experience. Share your creative brief and approval contact before the event configuration is confirmed.',
      },
      {
        q: 'Can I request photo booth equipment for purchase in Faridabad?',
        a: 'Yes, equipment purchase enquiries are welcome. Describe the intended event work, required output and operating space to discuss suitable configurations and a separate purchase quote.',
      },
      {
        q: 'Can a photo booth be placed at a trade fair near Faridabad?',
        a: 'Rental enquiries for fairs and exhibitions are welcome, subject to organiser approval and site requirements. Share the stall size, event dates and expected visitor flow to discuss appropriate formats.',
      },
      {
        q: 'Do you handle events at factories or industrial sites?',
        a: 'Corporate and industrial event enquiries are welcome for designated event spaces, subject to venue permission, access and safety requirements. Discuss the site in advance so a suitable setup can be considered.',
      },
      {
        q: 'Is Faridabad covered with Delhi?',
        a: 'Faridabad has its own page and can be planned alongside Delhi if your event spans both. Mention your venues when you enquire.',
      },
      {
        q: 'Can a booth be used at a dealer meet or awards night in Faridabad?',
        a: 'Yes. A magazine or DSLR booth with branded templates suits awards and dealer meets. Share the venue and branding files and we will plan the setup.',
      },
      {
        q: 'Which booth suits a mixed-age community celebration in Faridabad?',
        a: 'Print-based experiences such as strip, instant or magnet booths may suit a mixed-age gathering. Share the guest profile, venue access and event length to discuss accessible placement, guest flow and print quantities.',
      },
    ],
    nearby: ['delhi', 'noida', 'gurugram'],
    areas: ['Sector 15', 'Sector 21', 'Surajkund Road', 'Sector 16'],
    image: null,
  },
  {
    slug: 'hyderabad',
    name: 'Hyderabad',
    state: 'Telangana',
    seo: {
      title: 'Photo Booth Rental in Hyderabad',
      description: 'Hire premium photo booths in Hyderabad for corporate conventions, brand activations and luxury weddings. Explore experiences, pricing and WhatsApp quotes.',
      image: images.galleryCorporate,
    },
    tagline: 'Premium photo booth experiences for Hyderabad’s conventions, brand campaigns and luxury wedding celebrations.',
    blurb: 'Business conventions, brand launches and grand receptions',
    intro: [
      'Explore photo booth rentals for conventions and technology events in HITEC City, company gatherings in Gachibowli, hotel receptions in Banjara Hills and private or brand-led celebrations in Jubilee Hills. Share the exact venue, hall and event date so availability and setup requirements can be confirmed.',
      'Indian Booths offers event rental enquiries for editorial portraits, interactive campaigns and personalised wedding keepsakes, with separate equipment purchase options for event professionals.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Hyderabad',
      text: 'For formal ballroom receptions, heritage-inspired celebrations or private family functions, consider a magazine cover, mirror portrait or vintage cabin where the venue permits it. Share the function programme and any guest photography or sharing preferences with the planner.',
    },
    corporate: {
      heading: 'Corporate events in Hyderabad',
      text: 'For technology conferences, convention exhibitions, awards and client galas, select the format around the desired guest output and operating schedule. Discuss approved corporate artwork, peak participation periods and organiser guidelines before confirming the configuration.',
    },
    localContext: [
      {
        title: 'Convention halls and exhibition stands',
        text: 'Check the venue’s supplier access arrangements, allocated footprint, load-in schedule, power requirements and visitor circulation.',
      },
      {
        title: 'Corporate campuses and brand showcases',
        text: 'Coordinate photography permissions, identity approvals, session timing and any connectivity or data-handling requirements with the event organiser.',
      },
      {
        title: 'Ballroom and heritage-inspired receptions',
        text: 'Match the photographic experience to the wedding layout, event programme and family preferences, including any restrictions on photography or sharing.',
      },
    ],
    eventSlugs: ['corporate-events', 'brand-activations', 'weddings', 'hospitality-events'],
    venueSetup: [
      'For conventions and exhibitions, provide the hall and stand plan, organiser instructions, access or supplier passes, permitted power and load-in or dismantling slots.',
      'For office and hotel events, confirm supplier entrance, lift clearance, approved photography locations and space for guest participation.',
      'For interactive or digital sharing formats, discuss venue connectivity, guest consent, network access and any supported fallback workflow.',
      'For outdoor or heritage-style venues, confirm sheltered and level placement, safe power, permitted equipment access and any venue-specific styling restrictions.',
    ],
    bookingNote: 'Share the exact venue or convention hall, event date, schedule, guest volume and organiser guidelines for your Hyderabad photo booth rental enquiry.',
    productNotes: [
      { slug: '360-photo-booth', note: 'Movement-led video for sangeet, gala parties or brand showcases where the venue allows level flooring and safe operating clearances.' },
      { slug: 'magazine-photo-booth', note: 'Editorial cover portraits for grand receptions, awards evenings and business conventions; discuss artwork and installation footprint.' },
      {
        slug: 'mirror-photo-booth',
        note: 'Elegant full-length portraits for ballroom weddings, client dinners and formal hospitality events; confirm placement and guest standing space.',
      },
      {
        slug: 'vintage-photo-booth',
        note: 'A styled cabin for heritage-inspired wedding celebrations or curated events, subject to suitable access and a protected position.',
      },
      { slug: 'ai-photo-booth', note: 'Interactive portrait concepts for product demonstrations and technology exhibitions; agree creative, technical and guest-sharing requirements.' },
      {
        slug: 'dslr-photo-booth',
        note: 'Studio-style portraits for convention delegates, award ceremonies, company events and formal receptions.',
      },
      {
        slug: 'instant-photo-booth',
        note: 'Print keepsakes for family gatherings, conference breaks and wedding functions where guests want a physical souvenir.',
      },
      {
        slug: 'strip-photo-booth',
        note: 'A classic strip-print experience for company celebrations and family functions; discuss print capacity for peak participation.',
      },
      { slug: 'magnet-photo-booth', note: 'A portable branded souvenir for trade exhibitions and sponsored visitor experiences; agree artwork and output quantities.' },
    ],
    faqs: [
      {
        q: 'How much does a photo booth rental cost in Hyderabad?',
        a: 'The quotation depends on the chosen format, operating hours, guest volume, approved creative, deliverables and venue logistics. Select Hyderabad and your preferred booth on the pricing page, then share your event brief for a tailored quote.',
      },
      {
        q: 'Can I hire a photo booth for a convention or business conference in Hyderabad?',
        a: 'Yes, enquiries are welcome for conferences, exhibitions, awards and business gatherings. Share the hall or stand location, event dates, delegate programme, guest count and organiser requirements to discuss the setup.',
      },
      {
        q: 'Do you cover events in HITEC City and Gachibowli?',
        a: 'Yes, rental enquiries are welcome for events in both areas, as well as Banjara Hills and Jubilee Hills. Provide the full venue address, date and access arrangements so availability and logistics can be confirmed.',
      },
      {
        q: 'Can a Hyderabad photo booth be branded for a product launch or exhibition?',
        a: 'Yes. Share your approved campaign assets, stand plan, audience and desired output. A magazine cover, DSLR portrait, AI concept or branded print keepsake can be discussed based on the configuration and venue.',
      },
      {
        q: 'Which photo booth suits a luxury wedding or walima reception in Hyderabad?',
        a: 'Consider a mirror or personalised magazine portrait for a formal reception, a vintage cabin where the venue allows it, or a print-based experience for smaller functions. Share the schedule, guest preferences and any photography or privacy requirements.',
      },
      {
        q: 'What should I check before booking a photo booth for a Hyderabad convention venue?',
        a: 'Ask for organiser instructions covering allocated floor space, supplier passes, loading windows, approved power, branding limitations and breakdown deadlines. Share those details with the event date and preferred format.',
      },
      {
        q: 'Can an AI photo booth support live sharing at my Hyderabad event?',
        a: 'Discuss the selected configuration, venue connectivity, network permissions and guest consent in advance. Live sharing or later file delivery depends on the setup and the agreed workflow.',
      },
      {
        q: 'Can Hyderabad agencies discuss white-label booth services?',
        a: 'Yes. Share the agency brief, approved client-facing brand assets, photo and sharing permissions and requested deliverables. Any white-label arrangement is subject to the agreed scope and availability.',
      },
      {
        q: 'Can I buy photo booth equipment in Hyderabad instead of renting?',
        a: 'Yes, purchase enquiries are handled separately. Describe your target events, preferred output, transport needs and support requirements for a configuration-specific quotation.',
      },
    ],
    nearby: ['bengaluru', 'pune'],
    areas: ['HITEC City', 'Banjara Hills', 'Jubilee Hills', 'Gachibowli'],
    image: images.cityHyderabad,
  },
] satisfies City[]

export function getCity(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug)
}

/** Public URL path for a city landing page, e.g. `/photo-booth-services-in-delhi`. */
export const CITY_PATH_PREFIX = 'photo-booth-services-in-'

export function cityPath(slug: CitySlug) {
  return `/${CITY_PATH_PREFIX}${slug}`
}

/** Converts a route param such as `photo-booth-services-in-delhi` to its city, or undefined. */
export function getCityByRouteParam(param: string) {
  if (!param.startsWith(CITY_PATH_PREFIX)) return undefined
  return getCity(param.slice(CITY_PATH_PREFIX.length))
}
