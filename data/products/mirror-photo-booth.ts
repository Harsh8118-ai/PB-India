import type { Product } from '@/types/product'
import { images } from '../images'
import { opt, std } from './_helpers'

export const mirrorPhotoBooth: Product = {
  slug: 'mirror-photo-booth',
  name: 'Mirror Photo Booth',
  shortName: 'Mirror',
  kicker: 'Interactive portrait',
  tagline: 'A full-length mirror that talks back.',
  summary: 'An interactive full-length mirror with touch prompts, animations and on-the-spot photographs.',
  seo: {
    title: 'Mirror Photo Booth: Rent or Buy in India',
    description: 'Explore the mirror photo booth: a full-length interactive mirror for weddings and formal events. How it works, proposed specs, rental and purchase.',
  },
  image: images.pMirror,
  introduction: [
    'A mirror photo booth is a tall, framed mirror with a display behind the glass. When a guest steps up, animated prompts appear on the surface, walking them through a short photo session. At the end of it, the mirror shows their photograph.',
    'Its full-length format captures outfits head to toe, which makes it a natural fit for weddings, evening events and any occasion where how people look is part of the occasion.',
  ],
  experience:
    'Guests approach the mirror, follow the animated prompts, sign their photo with a fingertip if they like, and collect a print or receive a digital copy.',
  howItWorks: [
    { title: 'Approach the mirror', text: 'The mirror displays an invitation to touch the glass and begin.' },
    { title: 'Follow the prompts', text: 'Animated instructions guide the pose and run a short countdown.' },
    { title: 'Capture and personalise', text: 'The photo is captured and guests can write or draw on it by touch.' },
    { title: 'Print or share', text: 'The photo is printed on site where printing is included, or delivered digitally.' },
  ],
  highlights: [
    { title: 'Full-length portraits', text: 'Captures complete outfits, which suits weddings and formal events.' },
    { title: 'Interactive from the start', text: 'Animated prompts and touch interaction draw guests in.' },
    { title: 'An elegant frame', text: 'A refined piece of decor that complements formal interiors.' },
    { title: 'On-glass personalisation', text: 'Guests can sign or doodle on their photo by touch.' },
  ],
  atAGlance: [
    { label: 'Primary output', value: 'Photographs and prints' },
    { label: 'Best for', value: 'Weddings and formal events' },
    { label: 'Interaction', value: 'Touch and animation' },
    { label: 'Footprint', value: 'Medium; fragile transport' },
  ],
  specGroups: [
    {
      id: 'hardware',
      title: 'Hardware & equipment',
      items: [
        std('Mirror display unit', 'A full-length framed mirror with a display behind the glass. Dimensions and frame finish are confirmed per build.'),
        std('Integrated camera', 'A camera concealed within the unit, set at portrait height.'),
        std('Stand and support', 'A stable stand designed for a tall, glass-fronted unit.'),
        opt('Alternative frame finishes', 'Different frame materials and colours to match the venue.'),
      ],
    },
    {
      id: 'camera',
      title: 'Camera & image quality',
      items: [
        std('Portrait-format capture', 'Framing designed for full-length portraits of individuals or small groups.'),
        std('High-resolution stills', 'Files suitable for standard print sizes and digital sharing. Camera type is confirmed per configuration.'),
        opt('Higher-quality camera module', 'An upgraded camera for sharper results.'),
      ],
    },
    {
      id: 'lighting-display',
      title: 'Lighting & display',
      items: [
        std('Touch-sensitive display', 'A touch surface behind the glass for prompts, effects and signing.'),
        std('Front lighting', 'Soft lighting that flatters faces without heavy glare on the glass.'),
        opt('Additional lighting', 'Extra lighting to handle bright or reflective surroundings.'),
      ],
    },
    {
      id: 'software',
      title: 'Software & interactive features',
      items: [
        std('Animated prompts', 'On-screen animations and voice-free prompts to guide each session.'),
        std('On-glass signing', 'Guests can write or draw on the photo by touch.'),
        opt('Custom animations', 'Animations designed around the event theme or brand.'),
        opt('Messages and guest book mode', 'Guests leave written messages with their photos.'),
      ],
    },
    {
      id: 'output',
      title: 'Photo & video output',
      items: [
        std('Photographs', 'Still images with the on-glass personalisation applied.'),
        opt('GIF or short animated output', 'Short animated versions where the configuration supports it.'),
      ],
    },
    {
      id: 'printing-delivery',
      title: 'Printing & delivery',
      items: [
        std('Digital delivery', 'Photos shared by QR code or link, subject to connectivity.'),
        opt('On-site printing', 'A printer beside the mirror produces prints during the event. Print size and speed depend on the printer selected and are confirmed with your quote.'),
        opt('Online gallery', 'A private gallery of event photos for guests to browse.'),
      ],
    },
    {
      id: 'customisation',
      title: 'Customisation & branding',
      items: [
        std('Photo template', 'Names, dates, logos or messages added to each photo.'),
        std('Welcome screen', 'The idle screen shows event or brand messaging.'),
        opt('Bespoke frame and finish', 'Finishes chosen to match decor or brand colours.'),
      ],
    },
    {
      id: 'space-power',
      title: 'Space & power requirements',
      items: [
        std('Footprint', 'Wall-adjacent or free-standing placement with space for a queue. Exact footprint is confirmed per configuration.'),
        std('Standard mains power', 'A standard power point near the mirror.'),
        std('Controlled surroundings', 'Direct sunlight or very bright lights behind guests can reduce visibility on the glass; we advise on placement.'),
      ],
    },
    {
      id: 'setup-operations',
      title: 'Setup & operational requirements',
      items: [
        std('Careful handling', 'The mirror is a glass-fronted unit; it is transported and set up with care. Plan clear access, doorways and lifts.'),
        std('Calibration and testing', 'The touch surface, camera and lighting are checked before guests arrive.'),
        std('Attendant operation', 'An attendant manages the booth, guides guests and handles prints.'),
      ],
    },
  ],
  rentalInclusions: {
    standard: [
      'Mirror display unit with integrated camera',
      'An attendant for the booked period',
      'Delivery, setup and removal as agreed',
      'A standard photo template with event details',
      'Digital delivery of photographs',
    ],
    optional: ['On-site printing', 'Custom animations', 'Guest book mode', 'Alternative frame finish', 'Online gallery'],
  },
  purchaseConfiguration: {
    standard: [
      'Mirror display unit with camera and stand',
      'Touch software with prompts, signing and sharing',
      'Lighting configuration',
      'Setup guide and protective transport cases',
    ],
    optional: ['Printer package', 'Custom frame finish', 'Higher-quality camera', 'Custom animation packs', 'Onboarding and training support'],
  },
  useCases: ['Weddings and receptions', 'Hotel and banquet events', 'Corporate dinners and galas', 'Fashion and lifestyle events', 'Private parties'],
  eventSlugs: ['weddings', 'hospitality-events', 'corporate-events', 'brand-activations'],
  faqs: [
    { q: 'How does a mirror photo booth work?', a: 'A display behind a full-length mirror shows animated prompts. When a guest touches the glass, a short session runs, a photo is captured and the guest can personalise it by touch before printing or sharing.' },
    { q: 'Can it capture full outfits?', a: 'Yes. The full-length format is designed for head-to-toe portraits, which suits weddings and formal events.' },
    { q: 'Does the mirror work in bright light?', a: 'Direct sunlight or very bright lights behind guests can reduce visibility on the glass, so placement matters. Share your venue and we will advise on the best position.' },
    { q: 'Is the mirror fragile to transport?', a: 'It is a glass-fronted unit, so it is handled and transported with care. Plan clear access through doorways and lifts, and we will confirm requirements for your venue.' },
    { q: 'Can I buy a mirror photo booth?', a: 'Yes. Rental and purchase are both available. A purchase configuration covers the mirror unit, camera, software and optional printer package.' },
  ],
  related: ['magazine-photo-booth', 'vintage-photo-booth', '360-photo-booth'],
  blogSlugs: ['best-photo-booth-ideas-for-luxury-weddings', 'types-of-photo-booths', 'photo-booth-rental-cost-in-india'],
}
