import type { Product } from '@/types/product'
import { images } from '../images'
import { opt, std } from './_helpers'

export const dslrPhotoBooth: Product = {
  slug: 'dslr-photo-booth',
  name: 'DSLR Photo Booth',
  shortName: 'DSLR',
  kicker: 'Studio quality',
  tagline: 'Proper portraits, in the middle of the party.',
  summary: 'A studio-style setup with a professional camera and lighting for crisp, flattering portraits at events.',
  seo: {
    title: 'DSLR Photo Booth: Rent or Buy in India',
    description: 'Explore the DSLR photo booth for studio-quality event portraits: how it works, proposed camera and lighting specs, printing, rental and purchase in India.',
  },
  image: images.pDslr,
  introduction: [
    'A DSLR photo booth uses a professional camera and controlled lighting instead of the small built-in cameras found in many kiosks. The difference shows in skin tones, depth and detail, particularly in low-light venues where phone-grade sensors struggle.',
    'It suits events where photograph quality matters: corporate portraits, brand events, weddings and anywhere guests will keep or print what they take.',
  ],
  experience:
    'Guests step in front of a backdrop, trigger the camera themselves or with an attendant, and receive a polished portrait that can be printed on the spot or shared digitally.',
  howItWorks: [
    { title: 'Stand at the backdrop', text: 'Guests gather in front of a plain or branded backdrop, lit by studio-style lighting.' },
    { title: 'Trigger the camera', text: 'A touchscreen, button or attendant starts a countdown and the camera captures the image.' },
    { title: 'Review and choose', text: 'The portrait appears on the screen and guests can retake or approve it.' },
    { title: 'Print or share', text: 'Approved photos are printed on site if printing is included, or delivered digitally.' },
  ],
  highlights: [
    { title: 'Professional image quality', text: 'A larger sensor and proper lenses give cleaner, sharper results than a built-in camera.' },
    { title: 'Controlled lighting', text: 'Studio-style lighting keeps portraits flattering in any venue.' },
    { title: 'Clean, versatile look', text: 'A neutral backdrop suits any event style or can carry your branding.' },
    { title: 'Print-ready files', text: 'Image files suit both printing and digital use.' },
  ],
  atAGlance: [
    { label: 'Primary output', value: 'High-quality stills' },
    { label: 'Best for', value: 'Portraits, corporate and brand events' },
    { label: 'Delivery', value: 'Prints and digital' },
    { label: 'Footprint', value: 'Medium' },
  ],
  specGroups: [
    {
      id: 'hardware',
      title: 'Hardware & equipment',
      items: [
        std('Professional camera', 'A DSLR or mirrorless camera with a suitable lens, connected to the booth software. Exact camera and lens are confirmed per configuration.'),
        std('Trigger and control', 'A touchscreen or trigger button to start each session.'),
        std('Backdrop and stand', 'A backdrop on a stable stand, plain or custom-printed.'),
        opt('Enclosed or semi-enclosed frame', 'A frame or enclosure that defines the booth area and reduces ambient light interference.'),
      ],
    },
    {
      id: 'camera',
      title: 'Camera & image quality',
      items: [
        std('High-resolution stills', 'Image files suitable for standard print sizes and digital sharing.'),
        std('Tethered capture', 'The camera is connected to the booth software so images appear immediately for review.'),
        opt('Additional lens options', 'Alternative lenses for tighter or wider framing depending on group sizes.'),
      ],
    },
    {
      id: 'lighting-display',
      title: 'Lighting & display',
      items: [
        std('Studio-style lighting', 'Soft, controlled lighting, such as softboxes or ring lights, for flattering portraits.'),
        std('Preview screen', 'A screen showing the live view and the captured image for review.'),
        opt('Additional lights', 'Extra lights for larger groups or dramatic looks.'),
      ],
    },
    {
      id: 'software',
      title: 'Software & interactive features',
      items: [
        std('Photo layouts', 'Single-shot and multi-shot layouts selectable per event.'),
        std('Retake and approve', 'Guests can accept or retake a photo before it is printed or shared.'),
        opt('Colour and mono filters', 'A choice of looks applied to the final image.'),
        opt('Green screen backgrounds', 'Swap the backdrop digitally with event-themed scenes, subject to setup.'),
      ],
    },
    {
      id: 'output',
      title: 'Photo & video output',
      items: [
        std('JPEG still images', 'Standard image format compatible with print and social platforms.'),
        opt('Boomerang or GIF output', 'Short animated outputs from the same session, where the configuration supports it.'),
      ],
    },
    {
      id: 'printing-delivery',
      title: 'Printing & delivery',
      items: [
        std('Digital delivery', 'Photos shared by QR code or link, subject to connectivity.'),
        opt('On-site printing', 'A photo printer producing prints on site. Print sizes and speeds depend on the printer chosen and are confirmed with your configuration.'),
        opt('Online gallery', 'A private gallery of the event’s photos for guests to browse afterwards.'),
      ],
    },
    {
      id: 'customisation',
      title: 'Customisation & branding',
      items: [
        std('Photo template', 'A frame or overlay carrying event names, dates or logos.'),
        opt('Custom backdrop', 'A printed or styled backdrop designed for your event.'),
        opt('Branded stand and finishes', 'Finishes on the stand and surrounding set to match your brand.'),
      ],
    },
    {
      id: 'space-power',
      title: 'Space & power requirements',
      items: [
        std('Footprint', 'Space for the backdrop, camera position and lighting, plus a queue area. Exact footprint is confirmed per configuration.'),
        std('Standard mains power', 'One or more standard power points for the camera, lights and screen.'),
        std('Reasonable ceiling height', 'Enough height for lighting stands and a backdrop frame.'),
      ],
    },
    {
      id: 'setup-operations',
      title: 'Setup & operational requirements',
      items: [
        std('Light and camera testing', 'Lighting and camera are tested at the venue before the event starts.'),
        std('Attendant operation', 'An attendant manages the booth, helps with posing and handles prints.'),
        std('Consumables planning', 'Where printing is included, print media is planned to match your guest count.'),
      ],
    },
  ],
  rentalInclusions: {
    standard: [
      'Camera, lighting, backdrop and control screen',
      'An attendant for the booked period',
      'Delivery, setup and removal as agreed',
      'A standard photo template with event details',
      'Digital delivery of photos',
    ],
    optional: ['On-site printing', 'Custom backdrop', 'Green screen', 'Online gallery', 'GIF or boomerang output'],
  },
  purchaseConfiguration: {
    standard: [
      'Camera, lens and tethering configuration',
      'Lighting kit and backdrop stand',
      'Booth software with templates and sharing tools',
      'Transport cases and setup guide',
    ],
    optional: ['Printer package', 'Additional lenses and lighting', 'Enclosure frame', 'Green screen kit', 'Onboarding and training support'],
  },
  useCases: ['Corporate events and conferences', 'Weddings that value image quality', 'Brand events and portrait campaigns', 'Award nights', 'Studio-style event portraits'],
  eventSlugs: ['corporate-events', 'weddings', 'brand-activations', 'hospitality-events'],
  faqs: [
    { q: 'What makes a DSLR booth different from a standard photo booth?', a: 'It uses a professional camera and proper lighting instead of a small built-in camera, which generally gives sharper, more flattering portraits, particularly in dim venues.' },
    { q: 'Can the photos be printed on site?', a: 'Yes, printing can be added. Print sizes and speeds depend on the printer in your configuration; we confirm these details with your quote.' },
    { q: 'Is it suitable for large corporate events?', a: 'It works well for corporate events, especially where portrait quality and branding matter. For very high footfall, mention your guest count so we can advise on session length and queue flow.' },
    { q: 'Can I use my own backdrop or branding?', a: 'Yes. Templates, backdrops and finishes can carry your branding. Share logo files and brand guidelines with your enquiry.' },
    { q: 'Can I buy a DSLR photo booth?', a: 'Yes. Both rental and purchase are available. A purchase configuration covers the camera setup, lighting, software and optional printer package.' },
  ],
  related: ['instant-photo-booth', 'magazine-photo-booth', 'strip-photo-booth'],
  blogSlugs: ['how-to-choose-a-photo-booth-for-corporate-events', 'types-of-photo-booths', 'photo-booth-rental-cost-in-india'],
}
