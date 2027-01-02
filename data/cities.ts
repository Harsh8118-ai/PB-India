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
      'Based in Delhi NCR, Indian Booths helps event planners, companies and wedding hosts choose experiences around the event rather than a piece of equipment. Explore nine formats, from editorial portraits and interactive installations to printed keepsakes.',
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
      title: 'Photo Booth Services in Dehradun: Rent or Buy',
      description: 'Rent or buy a photo booth in Dehradun for valley weddings, resort celebrations and campus events. Compare formats and read local planning notes.',
    },
    tagline: 'Photo booths for Dehradun’s valley weddings, resorts and institutions.',
    blurb: 'Valley resorts, hill-country weddings and campus events',
    intro: [
      'Dehradun lies in the Doon valley at the foot of the Himalayan foothills, with the hill station of Mussoorie and the river town of Rishikesh within reach. Weddings and celebrations here often take place in resorts and lawns that make the most of the setting.',
      'The city is also known for its schools, colleges and national institutions, which hold annual days and cultural events through the year. Indian Booths offers rental and purchase enquiries across nine formats.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Dehradun',
      text: 'Weddings around Dehradun often take place at valley resorts and lawns, with guests travelling from other cities. A printed keepsake from an instant or magnet booth suits visiting families, while a vintage cabin or magazine booth gives resort terraces a distinctive set piece. Weather and hill-road access shape what is practical.',
    },
    corporate: {
      heading: 'Institutional and corporate events in Dehradun',
      text: 'Dehradun’s schools, colleges and institutions host annual days, farewells and ceremonies, and resorts host corporate retreats. Strip, instant and DSLR booths suit these gatherings, and a branded template can carry an institution’s name or crest.',
    },
    localContext: [
      {
        title: 'Resort and hill-country weddings',
        text: 'Resorts around the valley and nearby hills host weddings with a strong outdoor element. Road access and weather are worth planning for.',
      },
      {
        title: 'Schools, colleges and institutions',
        text: 'Dehradun’s educational and institutional community runs annual days, farewells and festivals, where simple, durable formats serve large groups.',
      },
      {
        title: 'Seasonal weather',
        text: 'Heavy monsoon rain and cool winter evenings both affect outdoor events, so covered placement is worth considering.',
      },
    ],
    eventSlugs: ['weddings', 'private-celebrations', 'hospitality-events', 'exhibitions'],
    venueSetup: [
      'During the monsoon, plan covered positions for equipment and guests.',
      'Hill-road access to resorts can be slow; confirm travel time with us when you enquire.',
      'For campus events, share the auditorium or ground layout so queue flow can be planned.',
    ],
    bookingNote: 'For resort venues in the hills, add the venue name and a rough travel route to your enquiry.',
    productNotes: [
      {
        slug: '360-photo-booth',
        note: 'Suits resort lawns and large halls for high-energy evenings; plan a covered position during the monsoon.',
      },
      {
        slug: 'magazine-photo-booth',
        note: 'A custom cover suits resort weddings and school or institutional galas in the valley.',
      },
      {
        slug: 'mirror-photo-booth',
        note: 'Fits indoor resort ballrooms; because it is glass-fronted, confirm the route over hill roads and steps.',
      },
      {
        slug: 'vintage-photo-booth',
        note: 'A covered cabin can work well on resort terraces with a rustic or heritage feel.',
      },
      {
        slug: 'ai-photo-booth',
        note: 'A novelty for campus fests and launches; confirm connectivity at the venue before relying on it.',
      },
      {
        slug: 'dslr-photo-booth',
        note: 'Clear portraits for annual days, ceremonies and institutional events where photographs are kept.',
      },
      {
        slug: 'instant-photo-booth',
        note: 'Printed photographs suit resort weddings, where guests have travelled in and want something to take home.',
      },
      {
        slug: 'strip-photo-booth',
        note: 'A classic, easy-to-use format for school and college events where many people want a keepsake.',
      },
      { slug: 'magnet-photo-booth', note: 'A lasting souvenir for destination guests and tourism-linked events.' },
    ],
    faqs: [
      {
        q: 'Can you set up at a resort outside Dehradun?',
        a: 'Resorts around the valley and in nearby hills are included in rental enquiries. Share the venue and date so we can confirm access and logistics.',
      },
      {
        q: 'Are photo booths suitable for school or college events?',
        a: 'Yes. Strip, instant and magnet formats are popular for annual days and farewells. Mention your expected guest count so we can plan sessions and print media.',
      },
      {
        q: 'Will rain affect an outdoor setup?',
        a: 'Yes, rain can affect equipment, so covered placement is recommended during the monsoon. We will discuss options for your venue.',
      },
      {
        q: 'How should I choose a booth for a school annual day in Dehradun?',
        a: 'Pick a format that moves quickly, such as strip, instant or DSLR, and plan print capacity around attendee numbers. Share the auditorium or ground layout and any branding requirements so templates and queue flow can be prepared.',
      },
      {
        q: 'Is a booth practical for a hill-station venue near Dehradun?',
        a: 'Often yes, though hill roads can be narrow and slow. Compact formats are easier to transport. Share the venue and route so we can confirm access and travel time.',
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
      title: 'Photo Booth Services in Chandigarh: Rent or Buy',
      description: 'Rent or buy a photo booth in Chandigarh, Mohali and Panchkula for weddings, college events and corporate celebrations. Compare formats and notes.',
    },
    tagline: 'Photo booths for Chandigarh’s weddings, campuses and corporate events.',
    blurb: 'Tricity weddings, campuses and corporate events',
    intro: [
      'Chandigarh is a planned city and the shared capital of Punjab and Haryana, with Mohali and Panchkula forming the wider tricity around it. Weddings here are lively, community-centred affairs, and the city’s universities and business parks add a steady stream of campus and corporate events.',
      'Indian Booths offers rental and purchase enquiries in Chandigarh and the tricity across nine photo booth formats.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Chandigarh',
      text: 'Weddings in Chandigarh and the wider tricity are large, music-led celebrations with long guest lists. A 360 booth suits the sangeet, a magazine booth gives the reception a personalised centrepiece, and strip or instant booths handle the many family functions around the main event.',
    },
    corporate: {
      heading: 'Corporate and campus events in Chandigarh',
      text: 'Chandigarh’s campuses, IT parks and business events call for formats that move quickly and carry branding. AI and DSLR booths suit corporate launches, and magnet or instant booths work for exhibition stalls and college fests.',
    },
    localContext: [
      {
        title: 'Lively wedding celebrations',
        text: 'Weddings across the region are known for their energy, with large guest lists and music-led functions. Formats that bring movement and fun suit these evenings.',
      },
      {
        title: 'Campuses and student events',
        text: 'The tricity has many colleges and universities. Fests, farewells and cultural events call for formats that move quickly and invite participation.',
      },
      {
        title: 'The wider tricity',
        text: 'Mohali and Panchkula host their own venues and corporate parks. Mention your exact venue so setup and travel can be planned.',
      },
    ],
    eventSlugs: ['weddings', 'private-celebrations', 'corporate-events', 'exhibitions'],
    venueSetup: [
      'Large guest lists mean queues: share your numbers so we can plan session length and printing capacity.',
      'For events in Mohali or Panchkula, confirm the exact venue address and access.',
      'Campus events usually need permissions; check with the institution on setup timings.',
    ],
    bookingNote: 'For venues in Mohali or Panchkula, include the exact venue address with your enquiry.',
    productNotes: [
      { slug: '360-photo-booth', note: 'A high-energy format that suits lively sangeet and reception evenings.' },
      {
        slug: 'magazine-photo-booth',
        note: 'A custom cover gives big wedding and college-gala evenings a bold, personalised centrepiece.',
      },
      { slug: 'mirror-photo-booth', note: 'Adds an elegant, interactive element to formal wedding receptions.' },
      {
        slug: 'vintage-photo-booth',
        note: 'A classic cabin suits farmhouse and banquet venues around the tricity, where there is room for it.',
      },
      {
        slug: 'ai-photo-booth',
        note: 'A novelty for campus events and launches in a city with a large student population.',
      },
      {
        slug: 'dslr-photo-booth',
        note: 'Delivers polished portraits for corporate events and award nights in the tricity’s business parks.',
      },
      { slug: 'instant-photo-booth', note: 'Printed photos work well for college fests and large family functions.' },
      {
        slug: 'strip-photo-booth',
        note: 'Quick and familiar, suited to college fests and big family functions with long guest lists.',
      },
      {
        slug: 'magnet-photo-booth',
        note: 'A lasting souvenir for exhibitions, fairs and brand stands around the tricity.',
      },
    ],
    faqs: [
      {
        q: 'Do you cover Mohali and Panchkula?',
        a: 'Chandigarh enquiries include the tricity. Mention your venue and we will confirm logistics.',
      },
      {
        q: 'Which booth is best for a big Punjabi-style wedding?',
        a: 'Many hosts choose a 360 booth for sangeet energy, paired with a printed format such as the instant or strip booth for keepsakes. We can suggest a combination for your functions.',
      },
      {
        q: 'Can I buy a photo booth for events in Chandigarh?',
        a: 'Yes. Purchase enquiries are open for all formats and for first-time and established operators alike.',
      },
      {
        q: 'How do I keep queues manageable with a long guest list in Chandigarh?',
        a: 'Plan for queues: choose quick-session formats, encourage group sessions, and add a second station or printer where printing is involved. Share your guest numbers and we will suggest a setup.',
      },
      {
        q: 'Can a booth work at a college fest in Chandigarh?',
        a: 'Yes. Strip, instant, magnet and AI booths are well suited to fests. Share the venue, expected footfall and any permissions needed, and we will plan queue flow and consumables.',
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
      title: 'Photo Booth Services in Bengaluru: Rent or Buy',
      description: 'Rent or buy a photo booth in Bengaluru for tech launches, offsites, garden weddings and celebrations. Compare formats and read local planning notes.',
    },
    tagline: 'Photo booths for Bengaluru’s launches, offsites and garden celebrations.',
    blurb: 'Tech launches, offsites and garden venues',
    intro: [
      'Bengaluru’s event life follows its technology and startup community: product launches, team offsites, hackathon finales and company celebrations. Its mild climate and green venues also make it popular for garden weddings and outdoor events.',
      'Indian Booths offers rental and purchase enquiries in Bengaluru across nine booth formats, for hosts, planners and entrepreneurs.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Bengaluru',
      text: 'Bengaluru’s mild climate and green venues make garden weddings and lawn receptions popular. A vintage cabin or mirror booth sits well in garden settings under cover, instant and strip booths suit family functions, and a magazine booth gives receptions a personalised cover.',
    },
    corporate: {
      heading: 'Corporate events in Bengaluru',
      text: 'Product launches, demo days, team offsites and company celebrations drive much of Bengaluru’s event calendar. AI and 360 booths suit technology audiences, DSLR booths suit conferences and portrait campaigns, and branded templates make sharing part of the experience.',
    },
    localContext: [
      {
        title: 'Technology and startup events',
        text: 'Launches, demo days and team celebrations favour formats that feel current and produce content people want to share.',
      },
      {
        title: 'Offsites and resorts',
        text: 'Companies often hold offsites at resorts outside the city. Confirm travel time and power access for these venues ahead of the date.',
      },
      {
        title: 'Garden and outdoor venues',
        text: 'Known as a garden city, Bengaluru has many lawns and open-air venues that suit relaxed daytime or evening events, with occasional rain to plan for.',
      },
    ],
    eventSlugs: ['corporate-events', 'brand-activations', 'weddings', 'private-celebrations'],
    venueSetup: [
      'Traffic in the city can be unpredictable; agree generous setup windows, especially for weekday events.',
      'For outdoor venues, ask about shaded or covered positions in case of rain.',
      'If your event depends on cloud or live sharing, confirm venue connectivity in advance.',
    ],
    bookingNote: 'For offsites outside the city, include the resort name and travel details with your enquiry.',
    productNotes: [
      { slug: '360-photo-booth', note: 'Brings energy to product launches and company celebrations.' },
      {
        slug: 'magazine-photo-booth',
        note: 'A custom cover works for product-launch evenings and weddings, carrying names or brand lines.',
      },
      { slug: 'mirror-photo-booth', note: 'An elegant, interactive piece for formal receptions and brand dinners.' },
      {
        slug: 'vintage-photo-booth',
        note: 'A period cabin suits garden venues and courtyards, ideally under cover in case of rain.',
      },
      { slug: 'ai-photo-booth', note: 'Fits technology audiences who enjoy seeing how a new format works.' },
      { slug: 'dslr-photo-booth', note: 'Polished portraits for conferences and award evenings.' },
      { slug: 'instant-photo-booth', note: 'A tactile keepsake for garden weddings and family gatherings.' },
      { slug: 'strip-photo-booth', note: 'A compact, familiar format for team celebrations and garden parties.' },
      { slug: 'magnet-photo-booth', note: 'A branded takeaway for delegates at exhibitions and company events.' },
    ],
    faqs: [
      {
        q: 'Can I rent a photo booth for a garden wedding in Bengaluru?',
        a: 'Yes. Garden and lawn venues are included in rental enquiries. Share the venue and date, and mention whether guests will be outdoors so we can advise on covered placement in case of rain.',
      },
      {
        q: 'Can I hire a photo booth for a company offsite outside Bengaluru?',
        a: 'Rental enquiries include offsites at resorts around the city. Share the venue and date so we can confirm logistics.',
      },
      {
        q: 'Do you offer booths for tech launches in Bengaluru?',
        a: 'Yes. The AI and 360 formats are popular for launches. Tell us about your product, audience and branding, and we will suggest a format.',
      },
      {
        q: 'How should I plan a booth for a garden venue in Bengaluru?',
        a: 'Choose a covered or shaded position in case of rain, check power access across the lawn, and keep electronics and prints dry. Share the venue layout and we will advise on placement.',
      },
      {
        q: 'What if my Bengaluru launch relies on live sharing?',
        a: 'Check venue connectivity in advance, since sharing and any cloud processing depend on it. We can discuss offline capture and later sharing where the format supports it.',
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
      title: 'Photo Booth Services in Ahmedabad: Rent or Buy',
      description: 'Rent or buy a photo booth in Ahmedabad for weddings, Navratri events, festivals and corporate occasions. Compare formats and local planning notes.',
    },
    tagline: 'Photo booths for Ahmedabad’s weddings, festivals and business events.',
    blurb: 'Grand weddings, festival seasons and family-business events',
    intro: [
      'Ahmedabad is Gujarat’s commercial centre, with a long tradition of large, elaborate family celebrations. Weddings are multi-function events, and the city’s festival calendar, from Navratri to the January kite festival, fills the year with gatherings.',
      'Indian Booths offers rental and purchase enquiries in Ahmedabad across nine photo booth formats, for hosts, planners and entrepreneurs.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Ahmedabad',
      text: 'Weddings in Ahmedabad are often large, multi-function affairs with long guest lists. A 360 booth suits music-led evenings, a magazine booth carries family names through a long schedule, and strip or instant booths work well for gatherings across several generations.',
    },
    corporate: {
      heading: 'Corporate events in Ahmedabad',
      text: 'Ahmedabad’s business community hosts anniversaries, dealer meets and product launches. DSLR and magazine booths give polished, brandable portraits, AI booths suit launches with younger audiences, and instant booths give attendees a keepsake.',
    },
    localContext: [
      {
        title: 'Large, multi-function weddings',
        text: 'Weddings often run across several functions with big guest lists. Different booths suit different functions, from music-led evenings to quieter family ceremonies.',
      },
      {
        title: 'Festival seasons',
        text: 'Navratri brings nights of garba across the city and Uttarayan in January fills rooftops and terraces. Both create demand for photo-led activations and community events.',
      },
      {
        title: 'Business and family-firm events',
        text: 'Family businesses and commercial firms host anniversaries, dealer meets and celebrations, where branded outputs are valued.',
      },
    ],
    eventSlugs: ['weddings', 'private-celebrations', 'corporate-events', 'brand-activations'],
    venueSetup: [
      'Festival dates book early; confirm yours as soon as it is fixed.',
      'Rooftop or terrace events need checks on access, flooring and wind.',
      'Large guest lists need printing capacity planned in advance for print-based formats.',
    ],
    bookingNote: 'Festival and peak-wedding dates fill early; share yours as soon as it is fixed.',
    productNotes: [
      {
        slug: '360-photo-booth',
        note: 'Fits music-led sangeet and garba evenings where guests enjoy performing for the camera.',
      },
      {
        slug: 'magazine-photo-booth',
        note: 'A custom cover carries family names and event themes through long wedding schedules.',
      },
      { slug: 'mirror-photo-booth', note: 'An elegant, full-length format for reception evenings.' },
      {
        slug: 'vintage-photo-booth',
        note: 'A classic cabin suits large wedding venues and farmhouses with room for it.',
      },
      {
        slug: 'ai-photo-booth',
        note: 'A talking point for business launches and youth-oriented events in the city.',
      },
      {
        slug: 'dslr-photo-booth',
        note: 'Polished portraits for weddings, family-business anniversaries and dealer events.',
      },
      {
        slug: 'instant-photo-booth',
        note: 'Prints are a natural keepsake for multi-function weddings and festival gatherings.',
      },
      {
        slug: 'strip-photo-booth',
        note: 'A friendly, quick format that all generations can use at family functions.',
      },
      { slug: 'magnet-photo-booth', note: 'A small souvenir for guests at big family occasions and fairs.' },
    ],
    faqs: [
      {
        q: 'Can I hire a photo booth for a Navratri or garba event?',
        a: 'Yes, festival and community events are included in rental enquiries. Share your venue, date and expected attendance and we will suggest a format and a queue plan.',
      },
      {
        q: 'Do you serve Gandhinagar as well as Ahmedabad?',
        a: 'Gandhinagar has its own page, and the two cities are close, so events across both can be discussed together.',
      },
      {
        q: 'Can I buy a booth to start a business in Ahmedabad?',
        a: 'Yes. Purchase enquiries are open for all formats. Describe your target events and we will outline suitable configurations.',
      },
      {
        q: 'How do I plan a booth for a multi-day Ahmedabad wedding?',
        a: 'List each function and its mood, then match formats: movement-led for music nights, polished for receptions, simple for family gatherings. Share your schedule and guest numbers and we can propose a plan.',
      },
      {
        q: 'Can a booth work on a rooftop or terrace in Ahmedabad?',
        a: 'It can, subject to access, flooring, wind and power. Share the venue details so we can confirm which formats are suitable and whether a covered position is needed.',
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
      title: 'Photo Booth Services in Gandhinagar: Rent or Buy',
      description: 'Rent or buy a photo booth in Gandhinagar for convention, institutional, corporate and wedding events. Compare formats and read planning notes.',
    },
    tagline: 'Photo booths for Gandhinagar’s conventions, institutions and celebrations.',
    blurb: 'Convention events, institutions and planned-city celebrations',
    intro: [
      'Gandhinagar is Gujarat’s planned capital, close to Ahmedabad, with a mix of government offices, institutions and newer business districts. Its convention facilities host large summits and exhibitions, and families in the city hold weddings and community events.',
      'Indian Booths offers rental and purchase enquiries in Gandhinagar across nine photo booth formats. Because the city is close to Ahmedabad, events across both can be planned together.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Gandhinagar',
      text: 'Weddings and family celebrations in Gandhinagar take place in banquet venues and community halls in a planned, spacious city. A magazine or mirror booth suits formal receptions, a vintage cabin works where space allows, and strip or instant booths suit family functions.',
    },
    corporate: {
      heading: 'Convention and institutional events in Gandhinagar',
      text: 'Conventions, summits, institutional ceremonies and business-district events shape Gandhinagar’s calendar. DSLR, instant and AI booths suit delegate-style events with quick sessions, and magnet booths work as take-home souvenirs for exhibitions.',
    },
    localContext: [
      {
        title: 'Convention and summit events',
        text: 'The city’s large convention venues host summits and exhibitions. Activations here need compact footprints, fast sessions and awareness of venue rules.',
      },
      {
        title: 'Institutional and academic gatherings',
        text: 'Government offices, universities and institutes hold ceremonies and cultural events, where simple, reliable formats suit large audiences.',
      },
      {
        title: 'Close to Ahmedabad',
        text: 'The two cities are about half an hour apart, which makes it practical to plan events and logistics across both.',
      },
    ],
    eventSlugs: ['corporate-events', 'exhibitions', 'weddings', 'private-celebrations'],
    venueSetup: [
      'For convention venues, request the exhibitor or organiser guidelines early; they set power, space and branding rules.',
      'Government and institutional events may have security and entry procedures; share names and vehicle details in advance.',
      'Large delegate numbers call for quick sessions; plan queue flow and printing capacity.',
    ],
    bookingNote: 'For convention or institutional venues, share the venue guidelines and entry requirements with your enquiry.',
    productNotes: [
      {
        slug: '360-photo-booth',
        note: 'Suits large convention-style halls and open grounds for celebration evenings; confirm space and rules with the venue.',
      },
      {
        slug: 'magazine-photo-booth',
        note: 'A custom cover works for institutional galas and celebrations that want a formal, personalised keepsake.',
      },
      { slug: 'mirror-photo-booth', note: 'An elegant option for formal receptions and corporate dinners.' },
      {
        slug: 'vintage-photo-booth',
        note: 'Works at larger wedding and banquet venues in the city that have room for the cabin.',
      },
      {
        slug: 'ai-photo-booth',
        note: 'A talking-point format for business and technology events in the city’s newer districts.',
      },
      { slug: 'dslr-photo-booth', note: 'Polished portraits suit ceremonies, summits and institutional events.' },
      {
        slug: 'instant-photo-booth',
        note: 'Printed photographs work well as keepsakes at conferences and community events.',
      },
      {
        slug: 'strip-photo-booth',
        note: 'Quick and familiar, suited to institutional and college events with many attendees.',
      },
      { slug: 'magnet-photo-booth', note: 'A lasting souvenir for exhibition and delegate-style events.' },
    ],
    faqs: [
      {
        q: 'Can a photo booth be placed at a convention venue in Gandhinagar?',
        a: 'You can enquire for convention and exhibition use. Share the venue, hall and dates, and we will advise on compact formats and venue requirements.',
      },
      {
        q: 'Is Gandhinagar covered separately from Ahmedabad?',
        a: 'Yes, but the cities are close, so we can plan events across both together. Mention both venues when you enquire.',
      },
      {
        q: 'Do you support institutional events?',
        a: 'Rental enquiries include institutional and academic events. Share your event format and expected attendance so we can plan.',
      },
      {
        q: 'What do convention venues in Gandhinagar usually require?',
        a: 'Organiser guidelines typically cover power, space, branding and access times. Share them with your enquiry so we can choose a format and footprint that fit.',
      },
      {
        q: 'How do I keep delegate queues moving at a Gandhinagar event?',
        a: 'Choose a quick-session format, plan print capacity around delegate numbers and consider a second station for peak periods such as breaks. Share your schedule and expected attendance.',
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
      title: 'Photo Booth Services in Pune: Rent or Buy',
      description: 'Rent or buy a photo booth in Pune for corporate events, college festivals, weddings and celebrations. Compare formats and read local planning notes.',
    },
    tagline: 'Photo booths for Pune’s campuses, IT parks and family celebrations.',
    blurb: 'Campus festivals, IT parks and pleasant-weather weddings',
    intro: [
      'Pune combines a large student population with major IT and manufacturing employers, and a strong tradition of festival celebration. Colleges, offices and families all host events through the year, helped by a relatively pleasant climate.',
      'Indian Booths offers rental and purchase enquiries in Pune across nine formats, from compact keepsake booths to larger experiential ones.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Pune',
      text: 'Pune’s weddings and family celebrations benefit from a pleasant climate and a mix of garden and banquet venues. Vintage and mirror booths suit garden receptions under cover, magazine booths carry names through a celebration, and strip or instant booths work for family gatherings.',
    },
    corporate: {
      heading: 'Corporate and campus events in Pune',
      text: 'Pune’s IT parks, manufacturers and colleges host launches, annual days and fests. AI and 360 booths suit technology audiences, DSLR booths suit awards and portrait campaigns, and strip, instant or magnet booths suit campus fests and exhibitions.',
    },
    localContext: [
      {
        title: 'Campus fests and student events',
        text: 'Colleges run festivals, farewells and cultural weeks with large footfall. Quick, easy-to-use formats that produce a take-home keepsake tend to suit them.',
      },
      {
        title: 'IT parks and corporate events',
        text: 'Employers in the city’s business parks host team celebrations and client events. Branded templates and shareable output matter here.',
      },
      {
        title: 'Festivals and family celebrations',
        text: 'The city’s festival season, notably Ganeshotsav, and a steady wedding calendar mean venues and vendors are busy at predictable times.',
      },
    ],
    eventSlugs: ['private-celebrations', 'corporate-events', 'weddings', 'brand-activations'],
    venueSetup: [
      'Festival and peak-wedding dates fill up; enquire as early as you can.',
      'For campus events, check permissions and setup timings with the institution.',
      'Pune and Mumbai are close, so events across both can be planned together.',
    ],
    bookingNote: 'Festival dates and peak wedding periods fill quickly; share yours early.',
    productNotes: [
      { slug: '360-photo-booth', note: 'Adds energy to launch parties and wedding sangeet nights.' },
      {
        slug: 'magazine-photo-booth',
        note: 'A custom cover carries names or brand lines at weddings and company celebrations.',
      },
      { slug: 'mirror-photo-booth', note: 'An elegant interactive piece for formal receptions and brand evenings.' },
      {
        slug: 'vintage-photo-booth',
        note: 'A period cabin suits garden weddings and cultural events, preferably in a covered spot.',
      },
      {
        slug: 'ai-photo-booth',
        note: 'A talking point for campus fests and IT-park events in a city of students and technologists.',
      },
      { slug: 'dslr-photo-booth', note: 'Quality portraits for corporate and award events.' },
      { slug: 'instant-photo-booth', note: 'Printed keepsakes suit family celebrations and company get-togethers.' },
      { slug: 'strip-photo-booth', note: 'Familiar and quick, a good fit for college fests and farewells.' },
      {
        slug: 'magnet-photo-booth',
        note: 'A takeaway souvenir for fests, exhibitions and festival events across the city.',
      },
    ],
    faqs: [
      {
        q: 'Can I hire a photo booth for a college festival in Pune?',
        a: 'Yes. Share your venue, date and expected footfall and we will suggest formats that handle high volumes.',
      },
      {
        q: 'Do you cover IT park and corporate events?',
        a: 'Yes. Corporate events are included in rental enquiries. Send your branding files and event details to start.',
      },
      {
        q: 'Can I buy a booth if I am based in Pune?',
        a: 'Yes. Purchase enquiries are open for all formats. Tell us about your target events and we will outline suitable configurations.',
      },
      {
        q: 'How much print capacity should I plan for a Pune campus fest?',
        a: 'Printing is usually the slowest step, so base capacity on expected footfall and session length. We can suggest a second printer or station for peak hours. Share your numbers when you enquire.',
      },
      {
        q: 'How do I plan a booth during the festival season in Pune?',
        a: 'Enquire early, since venues and vendors are busy. Share your dates and venue, and confirm access and timing for setup, especially around festival crowds.',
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
      title: 'Photo Booth Services in Bhopal: Rent or Buy',
      description: 'Rent or buy a photo booth in Bhopal for weddings, lakeside events and institutional functions. Compare formats and read local planning notes.',
    },
    tagline: 'Photo booths for Bhopal’s lakeside weddings and institutional events.',
    blurb: 'Lakeside venues, weddings and institutional functions',
    intro: [
      'Bhopal, the capital of Madhya Pradesh, is often called the City of Lakes. Its lakeside venues, banquet halls and gardens host weddings and celebrations, while government offices, public-sector organisations and universities add institutional events to the calendar.',
      'Indian Booths offers rental and purchase enquiries in Bhopal across nine photo booth formats, for hosts, planners and entrepreneurs.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Bhopal',
      text: 'Bhopal’s lakeside venues, banquet halls and gardens host weddings for families who often have guests travelling in from other cities. A printed keepsake from an instant or magnet booth suits visitors, a magazine booth personalises the reception, and a mirror booth suits banquet halls kept away from damp lakeside air.',
    },
    corporate: {
      heading: 'Institutional and corporate events in Bhopal',
      text: 'Government bodies, public-sector organisations and universities host ceremonies, conferences and cultural events in Bhopal. DSLR and instant booths suit these gatherings, and a branded template can carry an institution’s name.',
    },
    localContext: [
      {
        title: 'Lakeside and garden venues',
        text: 'Open-air and lakeside venues are popular for celebrations. Evening breezes and damp air are worth planning for when placing equipment.',
      },
      {
        title: 'Institutional and organisational events',
        text: 'Government bodies, public-sector organisations and universities host ceremonies and conferences, where reliable, simple formats are valued.',
      },
      {
        title: 'A central location',
        text: 'Bhopal sits in the middle of the country, so hosts often have guests travelling in from several cities, which suits take-home keepsake formats.',
      },
    ],
    eventSlugs: ['weddings', 'private-celebrations', 'corporate-events', 'hospitality-events'],
    venueSetup: [
      'For lakeside venues, ask about wind and moisture protection for equipment.',
      'Institutional events may have entry and security procedures; share details with us in advance.',
      'If guests are travelling in from other cities, a printed keepsake format is worth considering.',
    ],
    bookingNote: 'For institutional venues, share entry procedures and contact details with your enquiry.',
    productNotes: [
      {
        slug: '360-photo-booth',
        note: 'Adds energy to wedding evenings and celebrations at larger banquet venues with floor space.',
      },
      {
        slug: 'magazine-photo-booth',
        note: 'A custom cover design gives weddings and anniversaries a personalised, display-worthy keepsake.',
      },
      {
        slug: 'mirror-photo-booth',
        note: 'An elegant piece for wedding receptions in banquet halls and lakeside venues, kept away from damp air.',
      },
      { slug: 'vintage-photo-booth', note: 'A classic cabin suits garden and courtyard venues.' },
      { slug: 'ai-photo-booth', note: 'A novelty for institutional fests and launches; confirm venue connectivity.' },
      {
        slug: 'dslr-photo-booth',
        note: 'Reliable portraits for institutional ceremonies, anniversaries and family occasions.',
      },
      { slug: 'instant-photo-booth', note: 'Prints are a good souvenir for guests who have travelled in.' },
      {
        slug: 'strip-photo-booth',
        note: 'A friendly, quick format for family functions and institutional celebrations.',
      },
      { slug: 'magnet-photo-booth', note: 'A keepsake for guests who have travelled to Bhopal from other cities.' },
    ],
    faqs: [
      {
        q: 'Can I hire a photo booth for a wedding in Bhopal?',
        a: 'Yes. Wedding rentals are included. Share your venue, date and functions, and we will suggest formats.',
      },
      {
        q: 'Do you handle institutional events?',
        a: 'Yes. Rental enquiries include institutional and organisational events. Share the venue and expected attendance to start.',
      },
      {
        q: 'Can I buy a booth for my events business in Bhopal?',
        a: 'Yes. Purchase enquiries are open. Tell us about your plans and we will outline configurations.',
      },
      {
        q: 'How does lakeside air affect a booth in Bhopal?',
        a: 'Damp, windy conditions are tough on electronics and print media. Choose a sheltered position, keep media dry and tell us if the venue is open-air.',
      },
      {
        q: 'Which booth suits guests travelling in for a Bhopal wedding?',
        a: 'Printed keepsake formats such as instant, strip and magnet booths give visiting guests something to take home. Share your guest count so print capacity can be planned.',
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
      title: 'Photo Booth Services in Hyderabad: Rent or Buy',
      description: 'Rent or buy a photo booth in Hyderabad for tech launches, heritage weddings, convention events and celebrations. Compare formats and local notes.',
    },
    tagline: 'Photo booths for Hyderabad’s tech events, heritage venues and weddings.',
    blurb: 'Tech campuses, convention centres and heritage venues',
    intro: [
      'Hyderabad combines a major technology district with a long cultural history. Product launches and conferences take place alongside lavish weddings, held in convention centres, hotels and heritage-style venues.',
      'Indian Booths offers rental and purchase enquiries in Hyderabad across nine photo booth formats, for hosts, planners and entrepreneurs.',
    ],
    weddings: {
      heading: 'Weddings and celebrations in Hyderabad',
      text: 'Weddings in Hyderabad are often grand and traditional, held in convention centres, hotel ballrooms and heritage-style venues. A mirror or magazine booth suits formal receptions, a vintage cabin sits well with heritage-style settings under cover, and a 360 booth adds energy to sangeet evenings.',
    },
    corporate: {
      heading: 'Corporate events in Hyderabad',
      text: 'Hyderabad’s technology district and convention venues host launches, conferences and company celebrations. AI and 360 booths suit technology audiences, DSLR booths suit conferences and award nights, and branded templates carry campaigns across social channels.',
    },
    localContext: [
      {
        title: 'A technology and business hub',
        text: 'The city’s technology district hosts launches, conferences and company celebrations that benefit from shareable, brandable formats.',
      },
      {
        title: 'Convention and hotel venues',
        text: 'Large convention centres and hotels host big events with set rules on access and power. Plan setup with the venue team early.',
      },
      {
        title: 'Weddings with a heritage flavour',
        text: 'Weddings here are often grand and traditional, with venues ranging from modern ballrooms to heritage-style properties.',
      },
    ],
    eventSlugs: ['weddings', 'corporate-events', 'brand-activations', 'hospitality-events'],
    venueSetup: [
      'Convention venues typically have organiser guidelines on power, rigging and branding; request them early.',
      'Hotels may restrict loading times and routes; confirm before choosing a larger format.',
      'For tech events relying on cloud processing or live sharing, check venue connectivity in advance.',
    ],
    bookingNote: 'For convention venues, send the organiser guidelines and hall details with your enquiry.',
    productNotes: [
      { slug: '360-photo-booth', note: 'Adds energy to sangeet nights and brand parties.' },
      { slug: 'magazine-photo-booth', note: 'A custom cover fits grand weddings and gala dinners.' },
      {
        slug: 'mirror-photo-booth',
        note: 'An elegant, interactive piece for formal receptions in hotels and ballrooms.',
      },
      {
        slug: 'vintage-photo-booth',
        note: 'A classic cabin suits heritage-style venues and garden receptions, preferably under cover.',
      },
      { slug: 'ai-photo-booth', note: 'A creative format for launches and technology events.' },
      {
        slug: 'dslr-photo-booth',
        note: 'Polished portraits for convention events, award nights and weddings across the city.',
      },
      {
        slug: 'instant-photo-booth',
        note: 'Printed keepsakes suit large weddings and convention events where guests want something to take home.',
      },
      {
        slug: 'strip-photo-booth',
        note: 'A quick, familiar format that handles big guest lists and mixed age groups.',
      },
      { slug: 'magnet-photo-booth', note: 'A branded takeaway for exhibitions, trade shows and tech-park events.' },
    ],
    faqs: [
      {
        q: 'Can I hire a photo booth for a tech launch in Hyderabad?',
        a: 'Yes. The AI and 360 formats are popular for launches. Share your branding and audience and we will suggest a format.',
      },
      {
        q: 'Do you serve heritage-style venues in Hyderabad?',
        a: 'Yes, subject to venue rules. Share the venue name and we will discuss which formats and placements are practical.',
      },
      {
        q: 'Can I buy a photo booth in Hyderabad?',
        a: 'Yes. Purchase enquiries are open for all formats. Tell us about your plans and we will outline configurations.',
      },
      {
        q: 'What should I check at a Hyderabad convention venue?',
        a: 'Organiser guidelines usually cover power, rigging, branding and access times. Share them so we can confirm footprint and setup.',
      },
      {
        q: 'Which booth is best for a large Hyderabad wedding?',
        a: 'It depends on the function. Mirror and magazine booths suit receptions, a 360 booth suits music-led nights and print-based booths suit family functions. Send your schedule and guest numbers for a suggested plan.',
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
