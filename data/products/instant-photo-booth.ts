import type { Product } from '@/types/product'
import { opt, std } from './_helpers'

export const instantPhotoBooth: Product = {
  slug: 'instant-photo-booth',
  name: 'Instant Photo Booth',
  shortName: 'Instant',
  kicker: 'Prints on the spot',
  tagline: 'A photograph in hand before the moment passes.',
  summary: 'A camera and printer station that produces physical photographs for guests while the event is still going on.',
  seo: {
    title: 'Instant Photo Booth: Rent or Buy in India',
    description: 'Explore the instant photo booth for on-the-spot prints at weddings and events: how it works, proposed specs, printing options, rental and purchase.',
  },
  image: null,
  introduction: [
    'An instant photo booth pairs a camera with an on-site printer so guests leave with a physical photograph in their hands. In an age of phone galleries, a printed photo still feels like a keepsake, and that tactile quality is the whole appeal.',
    'It is a practical, flexible format. It can be styled to suit any event, branded with a template, and works for single portraits as well as group shots.',
  ],
  experience:
    'Guests pose at the camera station, approve their photo on the screen and a print is produced on site, ready to take home or place in a guest book.',
  howItWorks: [
    { title: 'Pose at the station', text: 'Guests gather at the camera station, which includes a screen and a backdrop or marked photo area.' },
    { title: 'Capture and review', text: 'A countdown triggers the camera and the photo appears for approval.' },
    { title: 'Print on site', text: 'The approved photo is sent to the on-site printer and a print is produced while guests wait.' },
    { title: 'Take it home', text: 'Guests collect their print and can also receive a digital copy.' },
  ],
  highlights: [
    { title: 'A tangible keepsake', text: 'Guests leave with something they can hold, display or sign.' },
    { title: 'Flexible styling', text: 'Templates, backdrops and props can follow the event theme.' },
    { title: 'Works for any crowd', text: 'Simple enough for all ages to use without instruction.' },
    { title: 'Print and digital together', text: 'Guests can keep a print and also share a digital copy.' },
  ],
  atAGlance: [
    { label: 'Primary output', value: 'Printed photographs' },
    { label: 'Best for', value: 'Keepsake-led events' },
    { label: 'Delivery', value: 'Print plus digital' },
    { label: 'Footprint', value: 'Compact to medium' },
  ],
  specGroups: [
    {
      id: 'hardware',
      title: 'Hardware & equipment',
      items: [
        std('Camera station', 'A camera, screen and stand forming a self-contained capture point.'),
        std('On-site printer', 'A photo printer producing prints at the station. The printer type is confirmed per configuration.'),
        std('Backdrop or marked photo area', 'A defined spot for photos, with or without a backdrop.'),
        opt('Prop table', 'A table of props and a guest book for prints.'),
      ],
    },
    {
      id: 'camera',
      title: 'Camera & image quality',
      items: [
        std('High-resolution stills', 'Image files suited to the print sizes offered. Camera type is confirmed per configuration.'),
        opt('Professional camera upgrade', 'A DSLR or mirrorless setup for improved quality in low light.'),
      ],
    },
    {
      id: 'lighting-display',
      title: 'Lighting & display',
      items: [
        std('Front lighting', 'Soft lighting for even, flattering portraits.'),
        std('Preview screen', 'A screen to preview and approve each photo.'),
        opt('Additional lighting', 'Extra lighting for dim venues or larger groups.'),
      ],
    },
    {
      id: 'software',
      title: 'Software & interactive features',
      items: [
        std('Print layouts', 'Single-photo and multi-photo layouts, selected for the event.'),
        std('Retake option', 'Guests can retake before a print is made.'),
        opt('Filters and effects', 'Colour, black-and-white or themed finishes.'),
      ],
    },
    {
      id: 'output',
      title: 'Photo & video output',
      items: [
        std('JPEG stills', 'Standard images for print and sharing.'),
        opt('GIF or boomerang', 'Short animated outputs from the same session.'),
      ],
    },
    {
      id: 'printing-delivery',
      title: 'Printing & delivery',
      items: [
        std('Printed photographs', 'Prints produced on site. Available sizes and layouts depend on the printer in your configuration and are confirmed with your quote; we do not state a fixed print time.'),
        std('Digital delivery', 'A digital copy by QR code or link, subject to connectivity.'),
        opt('Additional printer for high footfall', 'A second printer to reduce waiting at busy events.'),
        opt('Guest book station', 'A station for mounting prints and writing messages.'),
      ],
    },
    {
      id: 'customisation',
      title: 'Customisation & branding',
      items: [
        std('Print template', 'Names, dates or logos printed on each photograph.'),
        opt('Custom backdrop', 'A backdrop designed around the event.'),
        opt('Branded stand and finishes', 'Finishes that carry your branding.'),
      ],
    },
    {
      id: 'space-power',
      title: 'Space & power requirements',
      items: [
        std('Footprint', 'Space for the camera station, printer and a short queue. Exact footprint is confirmed per configuration.'),
        std('Standard mains power', 'A standard power point near the station for the camera, screen and printer.'),
      ],
    },
    {
      id: 'setup-operations',
      title: 'Setup & operational requirements',
      items: [
        std('Print media planning', 'Print consumables are planned to suit your expected guest count. Share your numbers so we can plan.'),
        std('Attendant operation', 'An attendant helps guests, manages queues and replenishes print media.'),
        std('Setup and testing', 'Camera, printer and lighting are tested before guests arrive.'),
      ],
    },
  ],
  rentalInclusions: {
    standard: [
      'Camera station, screen and on-site printer',
      'Print media planned for your guest count',
      'An attendant for the booked period',
      'Delivery, setup and removal as agreed',
      'A standard print template and digital delivery',
    ],
    optional: ['Second printer for high footfall', 'Custom backdrop', 'Prop table and guest book', 'GIF or boomerang output', 'Professional camera upgrade'],
  },
  purchaseConfiguration: {
    standard: [
      'Camera station, screen and stand',
      'Photo printer package',
      'Booth software with print templates and sharing tools',
      'Setup guide and transport cases',
    ],
    optional: ['Second printer', 'Professional camera upgrade', 'Backdrop and lighting kit', 'Branded finishes', 'Onboarding and training support'],
  },
  useCases: ['Weddings and receptions', 'Birthdays and family functions', 'Corporate gatherings', 'Exhibition stalls', 'Events where a keepsake matters'],
  eventSlugs: ['private-celebrations', 'weddings', 'exhibitions', 'corporate-events'],
  faqs: [
    { q: 'How quickly are prints produced?', a: 'Prints are produced on site while guests wait. The exact time depends on the printer in your configuration, and we do not promise a fixed time. Tell us your guest count so we can plan printers and media.' },
    { q: 'What print sizes are available?', a: 'Available sizes and layouts depend on the printer and media in your configuration. We confirm the options with your quote.' },
    { q: 'Do guests also get digital copies?', a: 'Yes. A digital copy can be delivered by QR code or link, depending on connectivity at the venue.' },
    { q: 'What happens at a busy event?', a: 'Printing is the slowest part of the session, so we plan around your guest count and can add a second printer if needed.' },
    { q: 'Can I buy an instant photo booth?', a: 'Yes. Rental and purchase are both available. A purchase configuration covers the camera station, printer package, software and optional upgrades.' },
  ],
  related: ['strip-photo-booth', 'dslr-photo-booth', 'magnet-photo-booth'],
  blogSlugs: ['types-of-photo-booths', 'best-photo-booth-ideas-for-luxury-weddings', 'how-to-start-a-photo-booth-business-in-india'],
}
