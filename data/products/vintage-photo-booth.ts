import type { Product } from '@/types/product'
import { images } from '../images'
import { opt, std } from './_helpers'

export const vintagePhotoBooth: Product = {
  slug: 'vintage-photo-booth',
  name: 'Vintage Photo Booth',
  shortName: 'Vintage',
  kicker: 'Timeless character',
  tagline: 'The charm of the classic cabin.',
  summary: 'A wooden cabin with a curtain and a seat, inspired by the original booths and producing classic photo strips.',
  seo: {
    title: 'Vintage Photo Booth: Rent or Buy in India',
    description: 'Explore the vintage photo booth: a classic curtained cabin for weddings and heritage venues. How it works, proposed specs, rental and purchase options.',
  },
  image: images.pVintage,
  introduction: [
    'A vintage photo booth recreates the intimacy of the classic curtained cabin: warm wood, a bench seat and a curtain that closes behind you. Guests step inside, take a short sequence of frames and step out with a printed strip.',
    'The capture is digital and the finish is vintage. The cabin is styled as a period piece, and the photographs can be given a classic look, which makes it a natural fit for heritage venues, garden weddings and anyone who loves a nostalgic keepsake.',
  ],
  experience:
    'Guests slip behind the curtain, sit together and take a sequence of frames. The strip emerges shortly afterwards, a small keepsake with the character of the original booths.',
  howItWorks: [
    { title: 'Step inside', text: 'Guests enter the cabin and sit on the bench, with the curtain closed for a private moment.' },
    { title: 'Follow the prompts', text: 'On-screen prompts count down a short sequence of frames.' },
    { title: 'Photos are processed', text: 'Images are finished with a classic look, such as black-and-white or a warm tone.' },
    { title: 'Collect the strip', text: 'A printed strip is delivered at the cabin where printing is included, with digital copies available too.' },
  ],
  highlights: [
    { title: 'Timeless styling', text: 'A period-style cabin that becomes part of the decor.' },
    { title: 'Intimate by design', text: 'The curtain gives guests privacy, which often leads to more natural photographs.' },
    { title: 'Classic strips', text: 'A nostalgic keepsake format that guests like to take home.' },
    { title: 'Fits heritage settings', text: 'Complements courtyards, gardens and traditional venues.' },
  ],
  atAGlance: [
    { label: 'Primary output', value: 'Classic photo strips' },
    { label: 'Best for', value: 'Heritage venues and garden weddings' },
    { label: 'Style', value: 'Wooden cabin with curtain' },
    { label: 'Footprint', value: 'Medium to large' },
  ],
  specGroups: [
    {
      id: 'hardware',
      title: 'Hardware & equipment',
      items: [
        std('Wooden cabin', 'A free-standing cabin with a bench seat, curtain entrance and period-style finish. Final dimensions are confirmed per build.'),
        std('Interior camera', 'A camera mounted inside at seated face height.'),
        std('Control and display', 'An interior screen showing prompts and countdowns.'),
        opt('Interior or exterior detailing', 'Signage, brass-style details or custom trims to match the venue.'),
      ],
    },
    {
      id: 'camera',
      title: 'Camera & image quality',
      items: [
        std('Digital capture', 'Photographs are captured digitally, then finished with a vintage-style look.'),
        std('Sequence capture', 'A short sequence of frames per session. Number of frames is set in the layout.'),
        opt('Higher-quality camera', 'An upgraded camera for sharper images.'),
      ],
    },
    {
      id: 'lighting-display',
      title: 'Lighting & display',
      items: [
        std('Interior lighting', 'Soft lighting inside the cabin, positioned for even faces.'),
        std('Countdown display', 'A screen inside the cabin guiding poses and timing.'),
        opt('Exterior accent lighting', 'Lighting outside the cabin to make it a focal point of the venue.'),
      ],
    },
    {
      id: 'software',
      title: 'Software & interactive features',
      items: [
        std('Strip layouts', 'A choice of strip layouts, such as three or four frames. Available layouts are confirmed with your configuration.'),
        std('Vintage filters', 'Black-and-white, sepia or warm-tone finishes.'),
        opt('Colour and mono toggle', 'Allow guests to choose their finish at the start of a session.'),
      ],
    },
    {
      id: 'output',
      title: 'Photo & video output',
      items: [
        std('Photo strip', 'A vertical strip of frames in a classic layout.'),
        std('Individual images', 'Each frame is also available as a digital image.'),
        opt('GIF output', 'A short animated GIF of the sequence.'),
      ],
    },
    {
      id: 'printing-delivery',
      title: 'Printing & delivery',
      items: [
        std('Digital delivery', 'Photos shared by QR code or link, subject to connectivity.'),
        opt('On-site strip printing', 'Strips printed during the event. Print size and speed depend on the printer in your configuration and are confirmed with your quote.'),
        opt('Duplicate strips', 'Two copies per session so groups can each keep one.'),
      ],
    },
    {
      id: 'customisation',
      title: 'Customisation & branding',
      items: [
        std('Strip template', 'Names, dates or logos printed on the strip.'),
        opt('Custom cabin finish', 'Colour or finish choices for the cabin exterior and curtain.'),
        opt('Branded signage', 'Custom signage above or beside the cabin.'),
      ],
    },
    {
      id: 'space-power',
      title: 'Space & power requirements',
      items: [
        std('Footprint', 'The cabin needs a clear area with room for a queue. It is larger than most open-style booths; exact footprint is confirmed per configuration.'),
        std('Standard mains power', 'A standard power point near the cabin.'),
        std('Level surface and venue access', 'The cabin is moved in pieces or as a unit. Check door widths, lifts and steps with us before the event.'),
      ],
    },
    {
      id: 'setup-operations',
      title: 'Setup & operational requirements',
      items: [
        std('Assembly', 'The cabin is assembled and tested at the venue before guests arrive. Required time is confirmed per venue.'),
        std('Attendant operation', 'An attendant manages the queue, prints and any consumables.'),
        std('Indoor or covered placement', 'Best placed indoors or under cover, as weather can affect the cabin and equipment.'),
      ],
    },
  ],
  rentalInclusions: {
    standard: [
      'Wooden cabin with interior camera, lighting and display',
      'An attendant for the booked period',
      'Delivery, setup and removal as agreed',
      'A standard strip template with event details',
      'Digital delivery of photographs',
    ],
    optional: ['On-site strip printing', 'Duplicate strips', 'GIF output', 'Custom cabin finish', 'Branded signage'],
  },
  purchaseConfiguration: {
    standard: [
      'Cabin with bench seat and curtain',
      'Interior camera, lighting and display',
      'Booth software with strip templates and filters',
      'Assembly guide and transport considerations',
    ],
    optional: ['Printer package', 'Custom cabin finish', 'Higher-quality camera', 'Branded signage', 'Onboarding and training support'],
  },
  useCases: ['Heritage-venue weddings', 'Garden and courtyard celebrations', 'Hotel and hospitality events', 'Vintage or retro themed parties', 'Anniversaries and reunions'],
  eventSlugs: ['weddings', 'hospitality-events', 'private-celebrations', 'brand-activations'],
  faqs: [
    { q: 'Is the vintage booth analogue or digital?', a: 'The cabin is vintage in styling and the strip is classic in format, but capture and printing are digital. That keeps sessions quick and reliable at events.' },
    { q: 'How much space does the cabin need?', a: 'It needs a clear area for the cabin itself plus room for guests to queue. It is larger than open-style booths, so share your venue layout and we will confirm the exact footprint.' },
    { q: 'Can it be used outdoors?', a: 'It is best placed indoors or under cover, as weather can affect the cabin and equipment. Covered courtyards and terraces are often workable; ask us about your space.' },
    { q: 'Can the strips carry our names and date?', a: 'Yes. Strip templates can include names, dates, logos or a short message. Send your details with your enquiry.' },
    { q: 'Can I buy a vintage photo booth?', a: 'Yes. Rental and purchase are both available. A purchase configuration covers the cabin, camera, software and an optional printer package.' },
  ],
  related: ['strip-photo-booth', 'magazine-photo-booth', 'instant-photo-booth'],
  blogSlugs: ['best-photo-booth-ideas-for-luxury-weddings', 'types-of-photo-booths', 'photo-booth-rental-cost-in-india'],
}
