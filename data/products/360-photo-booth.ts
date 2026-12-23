import type { Product } from '@/types/product'
import { images } from '../images'
import { opt, std } from './_helpers'

export const photoBooth360: Product = {
  slug: '360-photo-booth',
  name: '360 Photo Booth',
  shortName: '360',
  kicker: 'Immersive video',
  tagline: 'Every angle, in cinematic slow motion.',
  summary: 'A rotating camera arm circles guests on a platform and records short slow-motion clips made for sharing.',
  seo: {
    title: '360 Photo Booth: Rent or Buy in India',
    description: 'Explore the 360 photo booth for weddings, launches and brand activations: how it works, proposed specs, rental inclusions and purchase options in India.',
  },
  image: images.p360,
  introduction: [
    'A 360 photo booth puts guests on a raised platform while a camera on a motorised arm travels around them, recording a short video from every side. The result is a clip that feels closer to a film shot than a snapshot, which is why it has become a fixture at sangeet nights, receptions and product launches.',
    'It is a video-first format. Where other booths produce a still or a print, the 360 booth produces movement, music and a sense of occasion, and the clips are designed to be shared on the same evening.',
  ],
  experience:
    'Guests step onto the platform, strike a pose, and the arm begins to rotate. A few seconds later a slow-motion clip with an event overlay and music is ready to review and share.',
  howItWorks: [
    { title: 'Step onto the platform', text: 'One guest or a small group stands on the platform. An attendant explains the pose or motion for the clip.' },
    { title: 'The arm rotates', text: 'The camera arm completes one or more passes around the group while capturing high-frame-rate video.' },
    { title: 'Effects and branding applied', text: 'The clip is processed with slow motion, your overlay and a music track chosen for the event.' },
    { title: 'Share instantly', text: 'Guests scan a code or open a link to download the clip, subject to the venue’s connectivity.' },
  ],
  highlights: [
    { title: 'Cinematic slow motion', text: 'High-frame-rate capture gives clips a smooth, filmic feel.' },
    { title: 'Made for sharing', text: 'Short vertical-friendly clips suit Instagram and WhatsApp.' },
    { title: 'Brandable', text: 'Overlays, intro and outro frames and music can follow your event or campaign.' },
    { title: 'High energy', text: 'Draws a crowd and gives guests a reason to perform for the camera.' },
  ],
  atAGlance: [
    { label: 'Primary output', value: 'Video clips' },
    { label: 'Best for', value: 'High-energy celebrations and launches' },
    { label: 'Delivery', value: 'QR code / link sharing' },
    { label: 'Footprint', value: 'Larger than most booths' },
  ],
  specGroups: [
    {
      id: 'hardware',
      title: 'Hardware & equipment',
      items: [
        std('Rotating platform', 'A raised, non-slip platform with a safe step-up for guests. Final dimensions and load rating are confirmed per build.'),
        std('Motorised camera arm', 'A motor-driven arm carries the camera around the platform at an adjustable speed.'),
        std('Control unit', 'A tablet or laptop operated by an attendant to start sessions, choose effects and share clips.'),
        opt('Handrail or support pole', 'A hand support for guests who prefer to steady themselves, useful for older guests.'),
        opt('Platform skirt or finish', 'Fabric or panel finishes to match the event styling.'),
      ],
    },
    {
      id: 'camera',
      title: 'Camera & image quality',
      items: [
        std('High-frame-rate video camera', 'Capable of the high-frame-rate recording needed for smooth slow motion. Exact camera and frame rate depend on the configuration supplied.'),
        std('HD video output', 'Clips are produced in HD resolution suited to phone screens and social platforms.'),
        opt('Higher-resolution capture', 'A higher-resolution camera configuration for large-screen playback or brand films.'),
      ],
    },
    {
      id: 'lighting-display',
      title: 'Lighting & display',
      items: [
        std('LED lighting', 'Lighting positioned to keep guests well lit as the arm rotates, so clips look consistent from every side.'),
        std('Operator screen', 'The operator can preview each clip before it is shared.'),
        opt('Guest display', 'A visible screen for guests to review and choose effects themselves.'),
        opt('Additional stage lighting', 'Extra fixtures or coloured lighting to match the event atmosphere.'),
      ],
    },
    {
      id: 'software',
      title: 'Software & interactive features',
      items: [
        std('Slow-motion and speed effects', 'Standard slow-motion processing with selectable speed profiles.'),
        std('Overlays and music', 'Event overlays and a chosen music track applied to each clip.'),
        opt('Branded intro and outro', 'Short title cards or logo sequences added to each clip.'),
        opt('Live sharing page', 'A gallery page where guests can view and download clips, where connectivity allows.'),
      ],
    },
    {
      id: 'output',
      title: 'Photo & video output',
      items: [
        std('MP4 video clips', 'Short clips in a widely compatible video format.'),
        std('Social-friendly formats', 'Clips prepared for use on mobile-first social platforms.'),
        opt('Full-event highlight reel', 'A compiled reel of the event’s clips, prepared after the event.'),
      ],
    },
    {
      id: 'printing-delivery',
      title: 'Printing & delivery',
      items: [
        std('Digital delivery', 'Clips are delivered digitally by QR code or link. Delivery speed depends on connectivity at the venue.'),
        std('Offline-friendly operation', 'The booth can capture and store clips locally if connectivity is limited, with sharing once a connection is available.'),
        opt('Printed keepsakes', 'A separate printing station for still frames taken from clips can be discussed on request.'),
      ],
    },
    {
      id: 'customisation',
      title: 'Customisation & branding',
      items: [
        std('Event overlay', 'Names, dates, logos or themes added to the clip frame.'),
        std('Music selection', 'Choose the track for the event; licensing of music is the client’s responsibility where required.'),
        opt('Platform and backdrop branding', 'Custom finishes on the platform and surrounding set.'),
      ],
    },
    {
      id: 'space-power',
      title: 'Space & power requirements',
      items: [
        std('Clear floor area', 'The platform and rotating arm need an obstruction-free area plus room for guests to queue. Indicatively a clear area of about 3 m × 3 m or larger; exact footprint is confirmed per configuration.'),
        std('Ceiling and overhead clearance', 'Overhead decor, lights or draping must stay clear of the arm’s path.'),
        std('Standard mains power', 'A single standard power point near the booth. Exact load is confirmed per configuration.'),
        std('Level, stable surface', 'A flat, stable floor is required; soft ground may need a base or flooring.'),
      ],
    },
    {
      id: 'setup-operations',
      title: 'Setup & operational requirements',
      items: [
        std('Setup time', 'Setup and testing should be completed before guests arrive. Required time is confirmed per venue.'),
        std('Attendant operation', 'An attendant manages the platform, safety and sharing throughout the event.'),
        std('Venue access', 'Confirm load-in routes, lift access and any venue rules before the event day.'),
        opt('Outdoor use', 'Outdoor setups need suitable flooring and weather protection and are discussed case by case.'),
      ],
    },
  ],
  rentalInclusions: {
    standard: [
      'The 360 platform, camera arm and control unit',
      'An attendant to operate the booth during the booked period',
      'Delivery, setup and removal as agreed for your venue',
      'Standard event overlay and music selection',
      'Digital delivery of clips by QR code or link',
    ],
    optional: ['Branded intro and outro', 'Additional stage lighting', 'Handrail or support pole', 'Platform or backdrop branding', 'Event highlight reel'],
  },
  purchaseConfiguration: {
    standard: [
      'Platform, motorised arm and camera configuration',
      'Control software with slow-motion, overlays and sharing tools',
      'LED lighting kit',
      'Transport cases and a setup guide',
    ],
    optional: ['Higher-resolution camera upgrade', 'Guest-facing display', 'Additional lighting', 'Branded finishes', 'Training and onboarding support'],
  },
  useCases: ['Sangeet nights and receptions', 'Product launches', 'Brand activations', 'Birthday and milestone parties', 'Nightlife and festival events'],
  eventSlugs: ['weddings', 'brand-activations', 'private-celebrations', 'corporate-events'],
  faqs: [
    { q: 'What does a 360 photo booth produce?', a: 'It produces short video clips recorded as a camera arm rotates around guests, usually presented in slow motion with an overlay and music. It is a video-first format rather than a photo or print format.' },
    { q: 'How many people fit on the platform?', a: 'Platform size varies by build, so capacity is confirmed for the configuration you choose. Smaller groups generally give the cleanest clips, and a short pose guide from the attendant helps.' },
    { q: 'How much space does a 360 booth need?', a: 'It needs a clear, level area for the platform and the full sweep of the arm, plus room for guests to queue. Indicatively about 3 m × 3 m or larger; we confirm the exact footprint for your configuration and venue.' },
    { q: 'Does it need an internet connection?', a: 'The booth can record and store clips locally. Instant sharing by QR code or link depends on connectivity at the venue, so a stable connection is recommended if live sharing matters to you.' },
    { q: 'Can I buy a 360 photo booth as well as rent one?', a: 'Yes. Both journeys are available. A rental includes an attendant and setup, while a purchase focuses on the equipment configuration, optional upgrades and onboarding support. Send an enquiry for either.' },
  ],
  related: ['ai-photo-booth', 'mirror-photo-booth', 'magazine-photo-booth'],
  blogSlugs: ['types-of-photo-booths', 'best-photo-booth-ideas-for-luxury-weddings', 'photo-booth-rental-cost-in-india'],
}
