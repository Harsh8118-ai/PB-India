import type { Product } from '@/types/product'
import { images } from '../images'
import { opt, std } from './_helpers'

export const aiPhotoBooth: Product = {
  slug: 'ai-photo-booth',
  name: 'AI Photo Booth',
  shortName: 'AI',
  kicker: 'Creative technology',
  tagline: 'Portraits, reimagined in the style of your event.',
  summary: 'A touchscreen booth that turns a guest’s photo into a stylised portrait using AI themes designed for your occasion.',
  seo: {
    title: 'AI Photo Booth: Rent or Buy in India',
    description: 'Explore the AI photo booth for launches and corporate events: how AI portraits work, proposed specs, consent notes, rental and purchase options in India.',
  },
  image: images.pAi,
  introduction: [
    'An AI photo booth captures a guest’s photo and transforms it into a stylised portrait, such as an illustration, a vintage poster or a theme built around your event or brand. Guests choose a style, take a picture and receive a finished artwork rather than a plain photograph.',
    'Because the output is created rather than simply captured, it works best where novelty and conversation matter: product launches, tech and brand events, and celebrations where guests enjoy seeing themselves in a new light.',
  ],
  experience:
    'Guests choose a style on the touchscreen, pose for the camera and watch their portrait take shape. Finished images can be shared digitally or, where printing is added, collected as a keepsake.',
  howItWorks: [
    { title: 'Choose a style', text: 'The guest picks from the themes prepared for your event on a touchscreen.' },
    { title: 'Photo capture', text: 'A camera captures the guest’s photo after a short countdown.' },
    { title: 'AI transformation', text: 'The image is processed into the selected style. Processing time depends on the configuration and connectivity.' },
    { title: 'Share or print', text: 'The finished portrait is delivered digitally and, if configured, printed on site.' },
  ],
  highlights: [
    { title: 'Event-specific styles', text: 'Themes can be shaped around your event, brand or campaign.' },
    { title: 'A talking point', text: 'Guests compare results, which keeps the booth active and social.' },
    { title: 'Digital-first', text: 'Output is built for sharing, with printing available as an addition.' },
    { title: 'Consent-aware', text: 'A consent step can be included before a guest’s image is processed.' },
  ],
  atAGlance: [
    { label: 'Primary output', value: 'Stylised digital portraits' },
    { label: 'Best for', value: 'Launches, tech and brand events' },
    { label: 'Connectivity', value: 'Stable internet recommended' },
    { label: 'Footprint', value: 'Compact to medium' },
  ],
  specGroups: [
    {
      id: 'hardware',
      title: 'Hardware & equipment',
      items: [
        std('Kiosk or stand', 'A freestanding kiosk housing the guest display and camera, finished to suit the event.'),
        std('Processing unit', 'A computer or equivalent unit to run the booth software. Specification depends on whether processing runs locally or in the cloud.'),
        opt('Branded kiosk shell', 'A custom-finished enclosure carrying your branding.'),
        opt('Secondary display', 'A second screen that shows results to the crowd.'),
      ],
    },
    {
      id: 'camera',
      title: 'Camera & image quality',
      items: [
        std('Front-facing camera', 'A camera positioned at face height for consistent portraits. Exact camera is confirmed per configuration.'),
        std('Countdown and framing guide', 'On-screen prompts help guests frame themselves for better AI results.'),
        opt('Higher-quality camera module', 'An upgraded camera for sharper input images.'),
      ],
    },
    {
      id: 'lighting-display',
      title: 'Lighting & display',
      items: [
        std('Touchscreen', 'A guest-facing touchscreen to choose styles and review results.'),
        std('Front lighting', 'Soft lighting to give the AI a clear, evenly lit face to work with.'),
        opt('Ambient colour lighting', 'Coloured or programmable lighting to match the event.'),
      ],
    },
    {
      id: 'software',
      title: 'Software & interactive features',
      items: [
        std('Style selection', 'A curated set of styles prepared for the event. The number and look of styles is agreed in advance.'),
        std('AI image generation', 'Software that transforms the captured photo into the chosen style. Processing may use a network connection depending on configuration.'),
        std('Consent screen', 'An on-screen notice and acceptance step before images are processed.'),
        opt('Content moderation filters', 'Filters to reduce the chance of unsuitable results.'),
        opt('Lead capture', 'An optional field to collect contact details, with appropriate consent.'),
      ],
    },
    {
      id: 'output',
      title: 'Photo & video output',
      items: [
        std('Digital images', 'Finished portraits as standard image files suitable for sharing.'),
        opt('Animated output', 'Short animated versions of the portrait where the configuration supports it.'),
      ],
    },
    {
      id: 'printing-delivery',
      title: 'Printing & delivery',
      items: [
        std('QR and link delivery', 'Guests receive their image digitally. Delivery speed depends on venue connectivity.'),
        opt('On-site printing', 'A photo printer can be added so guests leave with a printed portrait.'),
        opt('Email or messaging delivery', 'Delivery by email or messaging, subject to configuration and consent.'),
      ],
    },
    {
      id: 'customisation',
      title: 'Customisation & branding',
      items: [
        std('Custom style themes', 'Styles shaped around your event, colours or campaign.'),
        std('Branded frames', 'A logo or event frame added to each finished image.'),
        opt('Brand-specific style packs', 'A larger, dedicated set of styles built for a campaign.'),
      ],
    },
    {
      id: 'space-power',
      title: 'Space & power requirements',
      items: [
        std('Footprint', 'A compact area for the kiosk plus room for guests to queue. Exact footprint is confirmed per configuration.'),
        std('Standard mains power', 'A standard power point close to the booth.'),
        std('Reliable connectivity', 'A stable internet connection is recommended, especially where AI processing runs in the cloud. A dedicated connection may be requested for large events.'),
      ],
    },
    {
      id: 'setup-operations',
      title: 'Setup & operational requirements',
      items: [
        std('Pre-event testing', 'Styles, branding and connectivity are tested before guests arrive.'),
        std('Attendant support', 'An attendant helps guests, manages queues and monitors results.'),
        std('Data handling plan', 'How images are stored, shared and deleted is agreed before the event.'),
      ],
    },
  ],
  rentalInclusions: {
    standard: [
      'The AI booth kiosk, camera and display',
      'An attendant for the booked period',
      'Delivery, setup and removal as agreed',
      'A prepared set of styles and a standard branded frame',
      'Digital delivery of finished images',
    ],
    optional: ['Custom style pack', 'On-site printing', 'Content moderation filters', 'Lead capture', 'Branded kiosk shell'],
  },
  purchaseConfiguration: {
    standard: [
      'Kiosk, camera and touchscreen configuration',
      'Booth software with style management and sharing',
      'Lighting kit',
      'Setup guide and operating documentation',
    ],
    optional: ['Printer package', 'Additional style packs', 'Content moderation tools', 'Branded kiosk finish', 'Onboarding and training support'],
  },
  useCases: ['Product launches and tech events', 'Corporate offsites and conferences', 'Brand activations', 'Exhibitions', 'Parties that suit a modern, playful format'],
  eventSlugs: ['brand-activations', 'corporate-events', 'exhibitions', 'private-celebrations'],
  faqs: [
    { q: 'How does an AI photo booth work?', a: 'The guest picks a style, the booth captures a photo and software transforms it into a stylised portrait in that style. The result is delivered digitally and can be printed if a printer is added.' },
    { q: 'Does it need the internet?', a: 'It depends on how the booth is configured. Some processing may run over the internet, so a stable connection is recommended. We confirm connectivity needs for your configuration and venue.' },
    { q: 'What about guest privacy?', a: 'A consent step can be shown before any photo is processed, and the way images are stored, shared and deleted is agreed before the event. Tell us about any data requirements when you enquire.' },
    { q: 'Can the styles match my event or brand?', a: 'Yes. Styles can be shaped around your event theme or campaign. The number of styles and their look are agreed in advance.' },
    { q: 'Is the AI booth available to buy?', a: 'Yes, both rental and purchase journeys are available. A purchase enquiry covers the software configuration, optional printer package and onboarding support.' },
  ],
  related: ['360-photo-booth', 'dslr-photo-booth', 'mirror-photo-booth'],
  blogSlugs: ['types-of-photo-booths', 'how-to-choose-a-photo-booth-for-corporate-events', 'how-to-start-a-photo-booth-business-in-india'],
}
