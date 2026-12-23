import type { Product } from '@/types/product'
import { opt, std } from './_helpers'

export const magnetPhotoBooth: Product = {
  slug: 'magnet-photo-booth',
  name: 'Magnet Photo Booth',
  shortName: 'Magnet',
  kicker: 'A keepsake for the fridge',
  tagline: 'Turn a photograph into something that stays on display.',
  summary: 'A photo station that turns each guest’s photograph into a small magnet they can take home.',
  seo: {
    title: 'Magnet Photo Booth: Rent or Buy in India',
    description: 'Explore the magnet photo booth, which turns event photos into take-home magnets: how it works, proposed specs, operations, rental and purchase.',
  },
  image: null,
  introduction: [
    'A magnet photo booth turns a guest’s photograph into a small magnet. It is a keepsake designed to last: a photo from the day sits on a fridge or a metal board long after the event, rather than being lost in a phone gallery.',
    'It is a hands-on format. Because making the magnet involves printing and a finishing step, it works best where guests are happy to wait a little for something physical, such as weddings, family functions and exhibition stalls.',
  ],
  experience:
    'Guests pose for the camera and a few moments later receive a photograph mounted as a magnet, a small, personal souvenir of the occasion.',
  howItWorks: [
    { title: 'Pose at the station', text: 'The guest poses at a camera station, with a screen showing a preview.' },
    { title: 'Photo is printed', text: 'The approved photo is printed on site at a size that fits the magnet format.' },
    { title: 'Magnet is finished', text: 'The print is prepared and mounted as a magnet by an attendant or by the equipment, depending on the configuration.' },
    { title: 'Collect the magnet', text: 'The guest collects the finished magnet and can also receive a digital copy.' },
  ],
  highlights: [
    { title: 'A lasting souvenir', text: 'Magnets stay on display where phone photos tend to be forgotten.' },
    { title: 'Distinctive at events', text: 'A less common format that guests tend to remember and talk about.' },
    { title: 'Brandable', text: 'Event or brand artwork can be included on every magnet.' },
    { title: 'Print and digital', text: 'Guests keep the magnet and can also share a digital copy.' },
  ],
  atAGlance: [
    { label: 'Primary output', value: 'Photo magnets' },
    { label: 'Best for', value: 'Keepsake-led events and exhibitions' },
    { label: 'Process', value: 'Print then finish as magnet' },
    { label: 'Footprint', value: 'Compact' },
  ],
  specGroups: [
    {
      id: 'hardware',
      title: 'Hardware & equipment',
      items: [
        std('Camera station', 'A camera, screen and stand forming the capture point.'),
        std('Photo printer', 'A printer producing photographs at the size needed for the magnet format. The printer type is confirmed per configuration.'),
        std('Magnet finishing materials', 'Magnetic backing and finishing materials used to turn each print into a magnet. Exact materials and magnet size are confirmed per configuration.'),
        opt('Cutting or finishing equipment', 'Equipment that speeds up finishing, where the configuration supports it.'),
      ],
    },
    {
      id: 'camera',
      title: 'Camera & image quality',
      items: [
        std('High-resolution stills', 'Image files suited to the magnet print size. Camera type is confirmed per configuration.'),
        opt('Professional camera upgrade', 'A DSLR or mirrorless setup for better quality in low light.'),
      ],
    },
    {
      id: 'lighting-display',
      title: 'Lighting & display',
      items: [
        std('Front lighting', 'Soft lighting for even portraits.'),
        std('Preview screen', 'A screen to preview and approve each photo.'),
        opt('Additional lighting', 'Extra lighting for dim venues.'),
      ],
    },
    {
      id: 'software',
      title: 'Software & interactive features',
      items: [
        std('Magnet layouts', 'Layouts prepared for the magnet format, with borders and event text.'),
        std('Retake option', 'Guests can retake before printing starts.'),
        opt('Filters and effects', 'Colour, black-and-white or themed finishes.'),
      ],
    },
    {
      id: 'output',
      title: 'Photo & video output',
      items: [
        std('Photo magnet', 'The primary physical output.'),
        std('Digital image', 'A digital copy of each photograph.'),
        opt('GIF or boomerang', 'Short animated outputs from the same session.'),
      ],
    },
    {
      id: 'printing-delivery',
      title: 'Printing & delivery',
      items: [
        std('On-site printing and finishing', 'Magnets are made on site. Time per magnet depends on the equipment and whether finishing is manual or machine-assisted, so we do not state a fixed time. We plan around your guest count.'),
        std('Digital delivery', 'A digital copy by QR code or link, subject to connectivity.'),
        opt('Additional printer and finishing station', 'An extra station for high-footfall events.'),
      ],
    },
    {
      id: 'customisation',
      title: 'Customisation & branding',
      items: [
        std('Magnet template', 'Names, dates, logos or borders on every magnet.'),
        opt('Custom backdrop', 'A backdrop designed around the event.'),
        opt('Branded presentation', 'Branded cards or packaging for finished magnets.'),
      ],
    },
    {
      id: 'space-power',
      title: 'Space & power requirements',
      items: [
        std('Footprint', 'A table-top or compact station, with room for the camera area and the finishing area. Exact footprint is confirmed per configuration.'),
        std('Standard mains power', 'A standard power point near the station.'),
      ],
    },
    {
      id: 'setup-operations',
      title: 'Setup & operational requirements',
      items: [
        std('Attendant-assisted finishing', 'An attendant typically prepares each magnet, so staffing matters more than in other formats.'),
        std('Consumables planning', 'Print media and magnet materials are planned to match your guest count. Share numbers early.'),
        std('Setup and testing', 'Camera, printer and finishing area are tested before guests arrive.'),
      ],
    },
  ],
  rentalInclusions: {
    standard: [
      'Camera station, screen, printer and finishing materials',
      'Consumables planned for your guest count',
      'An attendant for the booked period',
      'Delivery, setup and removal as agreed',
      'A standard magnet template and digital delivery',
    ],
    optional: ['Additional station for high footfall', 'Custom backdrop', 'Branded packaging', 'GIF or boomerang output', 'Professional camera upgrade'],
  },
  purchaseConfiguration: {
    standard: [
      'Camera station and screen',
      'Printer and magnet finishing package',
      'Booth software with magnet layouts and sharing tools',
      'Setup guide and starter materials',
    ],
    optional: ['Additional finishing equipment', 'Professional camera upgrade', 'Backdrop and lighting kit', 'Branded finishes', 'Onboarding and training support'],
  },
  useCases: ['Weddings and family functions', 'Exhibition stalls and brand stands', 'Birthday parties', 'Corporate giveaways', 'Tourism and destination events'],
  eventSlugs: ['exhibitions', 'private-celebrations', 'weddings', 'brand-activations'],
  faqs: [
    { q: 'How is a photo magnet made?', a: 'The photograph is printed on site and then finished by mounting it on magnetic backing. Depending on the equipment, finishing may be done by an attendant or with finishing equipment.' },
    { q: 'How long does each magnet take?', a: 'Time per magnet depends on the equipment and finishing method, so we do not promise a fixed figure. We plan the number of stations around your guest count.' },
    { q: 'What size are the magnets?', a: 'Magnet size depends on the printer and materials in your configuration, and we confirm the options with your quote.' },
    { q: 'Is it good for busy events?', a: 'Magnets suit events where guests are happy to wait a little for something physical. For high footfall we recommend an additional station, and we advise based on your guest count.' },
    { q: 'Can I buy a magnet photo booth?', a: 'Yes. Rental and purchase are both available. A purchase configuration covers the camera station, printer, finishing materials and optional upgrades.' },
  ],
  related: ['instant-photo-booth', 'strip-photo-booth', 'dslr-photo-booth'],
  blogSlugs: ['types-of-photo-booths', 'how-to-start-a-photo-booth-business-in-india', 'photo-booth-rental-cost-in-india'],
}
