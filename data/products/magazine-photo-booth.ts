import type { Product } from '@/types/product'
import { images } from '../images'
import { opt, std } from './_helpers'

export const magazinePhotoBooth: Product = {
  slug: 'magazine-photo-booth',
  name: 'Magazine Photo Booth',
  shortName: 'Magazine',
  kicker: 'Cover story',
  tagline: 'Your guests, on the cover.',
  summary: 'A life-size cover frame with a custom masthead that puts every guest on the front page of their own magazine.',
  seo: {
    title: 'Magazine Photo Booth: Rent or Buy in India',
    description: 'Explore the magazine photo booth for weddings and galas: custom cover design, how it works, proposed specs, rental inclusions and purchase options.',
  },
  image: images.pMagazine,
  introduction: [
    'A magazine photo booth is a life-size cover frame with a custom masthead, headlines and cover lines designed around your couple, brand or occasion. Guests step inside, pose as cover stars and receive a photograph already laid out as a magazine cover.',
    'It is a graphic, art-directed format. The set photographs well, the keepsake is instantly recognisable, and the design can carry names, dates, logos and playful cover lines that make each event feel unique.',
  ],
  experience:
    'Guests step into the cover frame and pose. The photograph is dropped into the cover design, so what they take away looks like a real magazine cover with their face on it.',
  howItWorks: [
    { title: 'Design the cover', text: 'A masthead and cover lines are designed for your event. You approve the artwork before the day.' },
    { title: 'Guests step in', text: 'Guests stand inside the cover frame, with lighting and camera set up to suit the design.' },
    { title: 'Photo is captured', text: 'The camera captures the pose and the software places it inside the cover layout.' },
    { title: 'Print or share', text: 'The finished cover is printed on site where printing is included, or shared digitally.' },
  ],
  highlights: [
    { title: 'Custom cover design', text: 'Masthead, headlines and cover lines made for your couple, brand or event.' },
    { title: 'Striking backdrop', text: 'A bold, graphic set that reads clearly in photographs and in the room.' },
    { title: 'A memorable keepsake', text: 'A magazine-cover print that guests tend to keep and display.' },
    { title: 'Brand ready', text: 'Well suited to logos and campaign messaging for brand events.' },
  ],
  atAGlance: [
    { label: 'Primary output', value: 'Magazine-cover photographs' },
    { label: 'Best for', value: 'Weddings, galas and brand events' },
    { label: 'Design', value: 'Custom cover per event' },
    { label: 'Footprint', value: 'Medium' },
  ],
  specGroups: [
    {
      id: 'hardware',
      title: 'Hardware & equipment',
      items: [
        std('Cover frame', 'A life-size frame styled as a magazine cover, finished to suit the event. Dimensions are confirmed per build.'),
        std('Camera and stand', 'A camera mounted at portrait height, framed to match the cover layout.'),
        std('Control screen', 'A screen or tablet for the attendant to manage sessions.'),
        opt('Additional set dressing', 'Florals, props or extra panels to extend the cover set.'),
      ],
    },
    {
      id: 'camera',
      title: 'Camera & image quality',
      items: [
        std('Portrait-oriented capture', 'Framing set for full-length or half-length portraits inside the cover frame.'),
        std('High-resolution stills', 'Files suitable for standard print sizes and digital sharing. Camera type is confirmed per configuration.'),
        opt('Professional camera upgrade', 'A DSLR or mirrorless setup for higher image quality.'),
      ],
    },
    {
      id: 'lighting-display',
      title: 'Lighting & display',
      items: [
        std('Front and fill lighting', 'Even, flattering lighting positioned for portraits inside the frame.'),
        std('Preview screen', 'A screen showing the captured cover for approval.'),
        opt('Accent lighting', 'Additional lighting to highlight the cover design or set.'),
      ],
    },
    {
      id: 'software',
      title: 'Software & interactive features',
      items: [
        std('Cover layout automation', 'The photograph is placed into the cover template automatically.'),
        std('Retake option', 'Guests can retake before the cover is finalised.'),
        opt('Multiple cover designs', 'More than one cover layout in the same event, such as different mastheads for different groups.'),
      ],
    },
    {
      id: 'output',
      title: 'Photo & video output',
      items: [
        std('Cover-format image', 'A finished image laid out as a magazine cover.'),
        std('Plain photograph', 'The original photo, available alongside the cover version.'),
        opt('Animated or video output', 'Short motion outputs where the configuration supports it.'),
      ],
    },
    {
      id: 'printing-delivery',
      title: 'Printing & delivery',
      items: [
        std('Digital delivery', 'Covers shared by QR code or link, subject to connectivity.'),
        opt('On-site printing', 'Printed covers produced during the event. Print size and speed depend on the printer selected and are confirmed with your configuration.'),
        opt('Framed or mounted prints', 'Prints supplied in frames or mounts for display.'),
      ],
    },
    {
      id: 'customisation',
      title: 'Customisation & branding',
      items: [
        std('Custom masthead and cover lines', 'Names, dates, logos and headlines designed for the event, with a design proof for approval.'),
        std('Colour palette alignment', 'Cover and frame colours matched to your decor or brand.'),
        opt('Bespoke frame finish', 'Finishes and materials chosen to match the event styling.'),
      ],
    },
    {
      id: 'space-power',
      title: 'Space & power requirements',
      items: [
        std('Footprint', 'Room for the frame, camera position and lighting, plus a queue area. Exact footprint is confirmed per configuration.'),
        std('Standard mains power', 'A standard power point near the booth.'),
        std('Stable, level floor', 'A flat surface so the frame stands securely.'),
      ],
    },
    {
      id: 'setup-operations',
      title: 'Setup & operational requirements',
      items: [
        std('Artwork approval lead time', 'Design proofs are reviewed before the event; share your details with enough notice for revisions.'),
        std('Attendant operation', 'An attendant manages sessions, helps with poses and handles any printing.'),
        std('Setup and testing', 'The booth is assembled and tested before guests arrive. Required time is confirmed per venue.'),
      ],
    },
  ],
  rentalInclusions: {
    standard: [
      'Cover frame, camera, lighting and control screen',
      'One custom cover design with proof approval',
      'An attendant for the booked period',
      'Delivery, setup and removal as agreed',
      'Digital delivery of photographs',
    ],
    optional: ['On-site printing', 'Additional cover designs', 'Professional camera upgrade', 'Framed prints', 'Additional set dressing'],
  },
  purchaseConfiguration: {
    standard: [
      'Cover frame and stand',
      'Camera and lighting configuration',
      'Cover-layout software with template management',
      'Setup guide and transport cases',
    ],
    optional: ['Printer package', 'Template design service', 'Professional camera upgrade', 'Custom frame finishes', 'Onboarding and training support'],
  },
  useCases: ['Weddings, engagements and receptions', 'Corporate galas and award nights', 'Fashion and lifestyle events', 'Brand launches', 'Anniversary and milestone celebrations'],
  eventSlugs: ['weddings', 'corporate-events', 'brand-activations', 'hospitality-events'],
  faqs: [
    { q: 'What is a magazine photo booth?', a: 'It is a life-size cover frame where guests pose as cover stars. The photograph is placed into a custom magazine-cover layout so the keepsake looks like a real cover.' },
    { q: 'Can the cover carry our names, logo and headlines?', a: 'Yes. The masthead and cover lines are designed for your event, and a proof is shared for approval before the day. Send names, dates, logos and any preferred headlines when you enquire.' },
    { q: 'Is it suitable for corporate events?', a: 'Yes. It suits galas, award nights and brand events, where a branded cover turns each guest photo into a shareable piece of content.' },
    { q: 'Can covers be printed during the event?', a: 'Printing can be added. Print size and speed depend on the printer in your configuration, and we confirm these details with your quote.' },
    { q: 'Can I buy a magazine photo booth?', a: 'Yes. Both rental and purchase are available. A purchase configuration covers the frame, camera setup, software and optional printer package.' },
  ],
  related: ['mirror-photo-booth', 'vintage-photo-booth', 'dslr-photo-booth'],
  blogSlugs: ['best-photo-booth-ideas-for-luxury-weddings', 'types-of-photo-booths', 'how-to-choose-a-photo-booth-for-corporate-events'],
}
