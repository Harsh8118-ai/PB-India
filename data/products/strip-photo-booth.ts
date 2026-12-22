import type { Product } from '@/types/product'
import { opt, std } from './_helpers'

export const stripPhotoBooth: Product = {
  slug: 'strip-photo-booth',
  name: 'Strip Photo Booth',
  shortName: 'Strip',
  kicker: 'Classic keepsake',
  tagline: 'Four frames, one small piece of the night.',
  summary: 'A booth that produces the classic multi-frame photo strip, printed on the spot and made for keeping.',
  seo: {
    title: 'Strip Photo Booth: Rent or Buy in India',
    description: 'Explore the strip photo booth for classic multi-frame photo strips at weddings and parties: how it works, proposed specs, printing, rental and purchase.',
  },
  image: null,
  introduction: [
    'The photo strip is the original photo booth keepsake: several frames of the same group in quick succession, printed on a narrow vertical strip. A strip tells a tiny story, from the composed first frame to the laughing last one.',
    'A strip photo booth focuses on that format. It is simple for guests, quick to print and easy to personalise, and it suits events of almost any size or style.',
  ],
  experience:
    'Guests pose together for a sequence of frames. A strip is printed shortly afterwards, small enough to carry, tuck into a wallet or add to a guest book.',
  howItWorks: [
    { title: 'Gather at the booth', text: 'A guest or small group steps in front of the camera. The screen explains the sequence.' },
    { title: 'Pose for the sequence', text: 'A countdown triggers each frame, with a short pause between them for a change of pose.' },
    { title: 'Layout is composed', text: 'The frames are arranged on a strip template with event details.' },
    { title: 'Collect the strip', text: 'A printed strip is produced on site and a digital copy can be shared.' },
  ],
  highlights: [
    { title: 'The classic format', text: 'A multi-frame strip that guests recognise instantly.' },
    { title: 'Fits any event', text: 'A strip works equally well at a wedding, a birthday or a corporate dinner.' },
    { title: 'Easy to personalise', text: 'Names, dates, logos and borders can be printed on every strip.' },
    { title: 'Print and digital', text: 'Guests keep the strip and can also receive a digital copy.' },
  ],
  atAGlance: [
    { label: 'Primary output', value: 'Multi-frame photo strips' },
    { label: 'Best for', value: 'Keepsakes at any event size' },
    { label: 'Delivery', value: 'Print plus digital' },
    { label: 'Footprint', value: 'Compact to medium' },
  ],
  specGroups: [
    {
      id: 'hardware',
      title: 'Hardware & equipment',
      items: [
        std('Camera station or enclosure', 'A camera, screen and stand, either open-style or within a light enclosure. The format is confirmed per configuration.'),
        std('Strip printer', 'A printer able to produce narrow strips. The printer type is confirmed per configuration.'),
        opt('Cabin or curtain enclosure', 'A cabin-style enclosure for a more private, classic experience.'),
        opt('Prop set', 'A selection of props for use in the frames.'),
      ],
    },
    {
      id: 'camera',
      title: 'Camera & image quality',
      items: [
        std('Sequence capture', 'Several frames captured in rapid sequence for each session.'),
        std('High-resolution stills', 'Files suited to the strip format and digital sharing. Camera type is confirmed per configuration.'),
        opt('Professional camera upgrade', 'A DSLR or mirrorless setup for better quality in low light.'),
      ],
    },
    {
      id: 'lighting-display',
      title: 'Lighting & display',
      items: [
        std('Front lighting', 'Even, soft lighting for each frame.'),
        std('Countdown display', 'A screen showing the sequence and timings.'),
        opt('Additional lighting', 'Extra lighting for dim venues or larger groups.'),
      ],
    },
    {
      id: 'software',
      title: 'Software & interactive features',
      items: [
        std('Strip layouts', 'Two-, three- or four-frame strip layouts, chosen for the event. The available layouts are confirmed with your configuration.'),
        std('Colour and mono finishes', 'Colour or black-and-white finishes.'),
        opt('Guest-selectable filters', 'Let guests choose a finish at the start of a session.'),
      ],
    },
    {
      id: 'output',
      title: 'Photo & video output',
      items: [
        std('Photo strip image', 'A composed strip image as the main output.'),
        std('Individual frames', 'Each frame is also available as a digital image.'),
        opt('GIF output', 'An animated GIF compiled from the sequence.'),
      ],
    },
    {
      id: 'printing-delivery',
      title: 'Printing & delivery',
      items: [
        std('Printed strips', 'Strips printed on site. Print speed and media depend on the printer in your configuration and are confirmed with your quote; we do not state a fixed print time.'),
        std('Digital delivery', 'A digital copy by QR code or link, subject to connectivity.'),
        opt('Duplicate strips', 'Two copies per session so groups can each keep one.'),
        opt('Second printer', 'An additional printer for high-footfall events.'),
      ],
    },
    {
      id: 'customisation',
      title: 'Customisation & branding',
      items: [
        std('Strip template', 'Names, dates, logos or borders on every strip.'),
        opt('Custom backdrop', 'A backdrop designed around the event.'),
        opt('Branded stand and finishes', 'Finishes that carry your branding.'),
      ],
    },
    {
      id: 'space-power',
      title: 'Space & power requirements',
      items: [
        std('Footprint', 'Room for the station, printer and a short queue. An enclosed version needs more space. Exact footprint is confirmed per configuration.'),
        std('Standard mains power', 'A standard power point near the booth.'),
      ],
    },
    {
      id: 'setup-operations',
      title: 'Setup & operational requirements',
      items: [
        std('Print media planning', 'Strip media is planned to match your expected guest count.'),
        std('Attendant operation', 'An attendant manages the queue and replenishes print media.'),
        std('Setup and testing', 'The booth and printer are tested before guests arrive.'),
      ],
    },
  ],
  rentalInclusions: {
    standard: [
      'Camera station, screen and strip printer',
      'Print media planned for your guest count',
      'An attendant for the booked period',
      'Delivery, setup and removal as agreed',
      'A standard strip template and digital delivery',
    ],
    optional: ['Duplicate strips', 'Second printer', 'Cabin or curtain enclosure', 'Custom backdrop', 'GIF output'],
  },
  purchaseConfiguration: {
    standard: [
      'Camera station and screen',
      'Strip printer package',
      'Booth software with strip layouts and sharing tools',
      'Setup guide and transport cases',
    ],
    optional: ['Second printer', 'Enclosure or cabin', 'Professional camera upgrade', 'Branded finishes', 'Onboarding and training support'],
  },
  useCases: ['Weddings and receptions', 'Birthday parties and family events', 'Corporate dinners and offsites', 'College and school events', 'Any event where a small keepsake matters'],
  eventSlugs: ['private-celebrations', 'weddings', 'corporate-events', 'exhibitions'],
  faqs: [
    { q: 'What is a photo strip?', a: 'A photo strip is a narrow print that shows several frames of the same session in sequence, the classic photo booth keepsake. The number of frames and the layout are set before the event.' },
    { q: 'How many frames are on a strip?', a: 'Layouts commonly use between two and four frames. The available layouts are confirmed with your configuration, and the strip template can carry names, dates or logos.' },
    { q: 'How fast are strips printed?', a: 'Strips are printed on site while guests wait. Speed depends on the printer in your configuration; we do not promise a fixed time, and we can add a second printer for busy events.' },
    { q: 'What is the difference between a strip and an instant photo booth?', a: 'A strip booth is built around the multi-frame strip format, while an instant photo booth focuses on single or grouped prints. Many events suit either; the choice is about the keepsake you want.' },
    { q: 'Can I buy a strip photo booth?', a: 'Yes. Rental and purchase are both available. A purchase configuration covers the camera station, strip printer, software and optional upgrades.' },
  ],
  related: ['vintage-photo-booth', 'instant-photo-booth', 'magnet-photo-booth'],
  blogSlugs: ['types-of-photo-booths', 'best-photo-booth-ideas-for-luxury-weddings', 'how-to-start-a-photo-booth-business-in-india'],
}
