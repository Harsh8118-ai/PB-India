export type Booth = {
  slug: string
  name: string
  shortName: string
  tagline: string
  summary: string
  overview: string[]
  experience: string
  image: string
  imageAlt: string
  features: { title: string; text: string }[]
  details: { label: string; value: string }[]
  applications: string[]
  purchasable: boolean
}

export const booths: Booth[] = [
  {
    slug: '360-photo-booth',
    name: '360 Photo Booth',
    shortName: '360',
    tagline: 'Every angle, in cinematic slow motion.',
    summary: 'A rotating camera arm captures guests in sweeping slow-motion video from every side.',
    overview: [
      'The 360 Photo Booth places guests on a raised platform while a camera arm orbits around them, recording short, cinematic clips that feel made for sharing.',
      'It brings movement and energy to sangeet nights, receptions and product launches, turning a simple pose into a small moment of theatre.',
    ],
    experience:
      'Guests step onto the platform, strike a pose and let the arm do the rest. Clips can be framed with event-specific overlays and music.',
    image: '/images/booth-360.png',
    imageAlt: 'Guests posing on a 360 photo booth platform as the camera arm rotates at an evening event',
    features: [
      { title: 'Slow-motion capture', text: 'Short cinematic clips recorded as the arm moves around guests.' },
      { title: 'Custom overlays', text: 'Branded or wedding-themed frames applied to each clip.' },
      { title: 'Instant sharing', text: 'Clips can be shared digitally with guests at the event.' },
      { title: 'Group friendly', text: 'Designed for individuals, couples and small groups.' },
    ],
    details: [
      { label: 'Output', value: 'Video clips' },
      { label: 'Best for', value: 'High-energy celebrations' },
      { label: 'Space', value: 'Shared on enquiry' },
      { label: 'Setup', value: 'Discussed per venue' },
    ],
    applications: ['Sangeet & receptions', 'Product launches', 'Brand activations', 'Birthday celebrations'],
    purchasable: true,
  },
  {
    slug: 'magazine-photo-booth',
    name: 'Magazine Photo Booth',
    shortName: 'Magazine',
    tagline: 'Your guests, on the cover.',
    summary: 'A life-size cover frame that puts every guest on the front page of their own magazine.',
    overview: [
      'The Magazine Photo Booth is a life-size cover frame with a custom masthead and headlines, designed around your event, brand or couple.',
      'It is a simple, graphic installation that photographs beautifully and gives guests an instantly recognisable keepsake.',
    ],
    experience:
      'Guests step into the frame and pose as cover stars. The design can be tailored with names, dates, logos and playful cover lines.',
    image: '/images/booth-magazine.png',
    imageAlt: 'A woman in a black saree posing inside a life-size magazine cover frame at a gala',
    features: [
      { title: 'Custom cover design', text: 'Masthead and cover lines designed for your occasion.' },
      { title: 'Striking backdrop', text: 'A bold, graphic set that reads clearly in photographs.' },
      { title: 'Print or digital', text: 'Pair with a photographer or a camera station for keepsakes.' },
      { title: 'Brand ready', text: 'Well suited to logos and campaign messaging.' },
    ],
    details: [
      { label: 'Output', value: 'Photographs' },
      { label: 'Best for', value: 'Galas & weddings' },
      { label: 'Customisation', value: 'Fully designed' },
      { label: 'Setup', value: 'Discussed per venue' },
    ],
    applications: ['Weddings & engagements', 'Corporate galas', 'Fashion & lifestyle events', 'Award nights'],
    purchasable: false,
  },
  {
    slug: 'mirror-selfie-booth',
    name: 'Mirror Selfie Booth',
    shortName: 'Mirror',
    tagline: 'A full-length mirror that talks back.',
    summary: 'An interactive full-length mirror with touch prompts, animations and on-the-spot prints.',
    overview: [
      'The Mirror Selfie Booth is a tall, framed mirror with an interactive touch surface that guides guests through each shot with animations and prompts.',
      'Its full-length format captures outfits head to toe — a natural fit for weddings and elegant evenings.',
    ],
    experience:
      'Guests approach the mirror, follow on-screen prompts, sign their photo with a fingertip and collect a print.',
    image: '/images/booth-mirror.png',
    imageAlt: 'A tall mirror selfie booth with a slim brass frame in an ivory banquet hall',
    features: [
      { title: 'Full-length portraits', text: 'Captures complete outfits and group shots.' },
      { title: 'Touch interaction', text: 'Animated prompts and on-glass signatures.' },
      { title: 'Elegant frame', text: 'A refined piece that complements formal decor.' },
      { title: 'Prints & digital', text: 'Photos can be printed and shared.' },
    ],
    details: [
      { label: 'Output', value: 'Prints & digital' },
      { label: 'Best for', value: 'Weddings & formal events' },
      { label: 'Footprint', value: 'Shared on enquiry' },
      { label: 'Setup', value: 'Discussed per venue' },
    ],
    applications: ['Weddings & receptions', 'Hotel & banquet events', 'Corporate dinners', 'Private parties'],
    purchasable: true,
  },
  {
    slug: 'vintage-photo-booth',
    name: 'Vintage Photo Booth',
    shortName: 'Vintage',
    tagline: 'The charm of the classic cabin.',
    summary: 'A wooden cabin with a velvet curtain and classic photo strips, inspired by the original booths.',
    overview: [
      'The Vintage Photo Booth recreates the intimacy of the classic curtained cabin, with warm wood, brass details and timeless photo strips.',
      'It suits heritage venues, garden weddings and anyone who loves a nostalgic keepsake.',
    ],
    experience:
      'Guests slip behind the curtain, take a short sequence of frames and walk away with a classic strip.',
    image: '/images/booth-vintage.png',
    imageAlt: 'A vintage wooden photo booth cabin with an olive velvet curtain in a heritage courtyard',
    features: [
      { title: 'Classic photo strips', text: 'A nostalgic format guests love to keep.' },
      { title: 'Private cabin', text: 'An intimate space that encourages candid moments.' },
      { title: 'Heritage styling', text: 'Warm wood and brass that complement traditional venues.' },
      { title: 'Strip designs', text: 'Custom strip layouts with names and dates.' },
    ],
    details: [
      { label: 'Output', value: 'Photo strips' },
      { label: 'Best for', value: 'Heritage & garden venues' },
      { label: 'Footprint', value: 'Shared on enquiry' },
      { label: 'Setup', value: 'Discussed per venue' },
    ],
    applications: ['Heritage weddings', 'Mehendi & haldi', 'Anniversaries', 'Boutique hotel events'],
    purchasable: false,
  },
  {
    slug: 'ai-photo-booth',
    name: 'AI Photo Booth',
    shortName: 'AI',
    tagline: 'Portraits reimagined in new styles.',
    summary: 'A modern kiosk that transforms guest portraits into artistic, stylised images.',
    overview: [
      'The AI Photo Booth captures a portrait and reimagines it in a chosen visual style — from painterly to cinematic — on a large portrait display.',
      'It is a conversation starter for tech-forward brands, conferences and modern celebrations.',
    ],
    experience:
      'Guests choose a style, take a portrait and watch it transform on screen before sharing or printing it.',
    image: '/images/booth-ai.png',
    imageAlt: 'A professional using a sleek AI photo booth kiosk showing a stylised portrait on screen',
    features: [
      { title: 'Style transformations', text: 'Portraits reimagined in curated visual themes.' },
      { title: 'Brandable themes', text: 'Styles can be aligned to a campaign or event.' },
      { title: 'Large display', text: 'A portrait screen that draws a crowd.' },
      { title: 'Share & print', text: 'Results can be shared digitally or printed.' },
    ],
    details: [
      { label: 'Output', value: 'Stylised images' },
      { label: 'Best for', value: 'Brands & conferences' },
      { label: 'Connectivity', value: 'Discussed per venue' },
      { label: 'Setup', value: 'Discussed per venue' },
    ],
    applications: ['Tech conferences', 'Brand activations', 'Product launches', 'Modern weddings'],
    purchasable: true,
  },
  {
    slug: 'dslr-photo-booth',
    name: 'DSLR Photo Booth',
    shortName: 'DSLR',
    tagline: 'Studio-quality portraits, on location.',
    summary: 'A professional camera and studio lighting setup for crisp, high-quality guest portraits.',
    overview: [
      'The DSLR Photo Booth brings a professional camera, studio lighting and a printer together into a compact, open-air setup.',
      'It is the most versatile format — equally at home at a corporate summit or a family celebration.',
    ],
    experience:
      'Guests pose against a backdrop of your choice and receive polished portraits, printed or shared digitally.',
    image: '/images/booth-dslr.png',
    imageAlt: 'A DSLR photo booth with a camera on a stand, softbox light and printer on a beige backdrop',
    features: [
      { title: 'Professional camera', text: 'Crisp, detailed portraits with studio lighting.' },
      { title: 'Open-air format', text: 'Works well for large groups and families.' },
      { title: 'Backdrop options', text: 'Floral, fabric, branded or seamless backdrops.' },
      { title: 'Instant prints', text: 'Prints and digital copies available on the spot.' },
    ],
    details: [
      { label: 'Output', value: 'Prints & digital' },
      { label: 'Best for', value: 'All event types' },
      { label: 'Footprint', value: 'Shared on enquiry' },
      { label: 'Setup', value: 'Discussed per venue' },
    ],
    applications: ['Weddings', 'Corporate events', 'Family celebrations', 'Exhibitions'],
    purchasable: true,
  },
]

export function getBooth(slug: string) {
  return booths.find((b) => b.slug === slug)
}

export const services = [
  {
    id: 'weddings',
    name: 'Wedding Events',
    text: 'From mehendi to reception, booths styled to sit gracefully within your celebration.',
  },
  {
    id: 'corporate',
    name: 'Corporate Events',
    text: 'Polished experiences for conferences, offsites, award nights and annual days.',
  },
  {
    id: 'private-parties',
    name: 'Private Parties',
    text: 'Birthdays, anniversaries and family gatherings with keepsakes for every guest.',
  },
  {
    id: 'brand-activations',
    name: 'Brand Activations',
    text: 'Branded installations that invite participation and travel well on social media.',
  },
]

export const cities = [
  { id: 'delhi-ncr', name: 'Delhi NCR', areas: 'New Delhi, Gurugram & Noida', image: '/images/city-delhi.png', alt: 'India Gate in New Delhi at dawn' },
  { id: 'mumbai', name: 'Mumbai', areas: 'South Mumbai, Bandra & Juhu', image: '/images/city-mumbai.png', alt: 'Marine Drive in Mumbai at dusk' },
  { id: 'bangalore', name: 'Bangalore', areas: 'Gardens, resorts & tech parks', image: '/images/city-bangalore.png', alt: 'Bangalore Palace among trees' },
  { id: 'jaipur', name: 'Jaipur', areas: 'Palace & heritage weddings', image: '/images/city-jaipur.png', alt: 'Hawa Mahal in Jaipur' },
  { id: 'pune', name: 'Pune', areas: 'Vineyards, lawns & corporate', image: '/images/city-pune.png', alt: 'Shaniwar Wada gate in Pune' },
  { id: 'hyderabad', name: 'Hyderabad', areas: 'Convention & heritage venues', image: '/images/city-hyderabad.png', alt: 'Charminar in Hyderabad at dusk' },
]

export const purchaseLinks = [
  { href: '/purchase#equipment', name: 'Explore Equipment', text: 'Browse booths available to purchase.' },
  { href: '/purchase#business', name: 'Business Opportunities', text: 'Considerations for starting out.' },
  { href: '/enquire?type=purchase', name: 'Purchase Enquiries', text: 'Request product information.' },
]

export const WHATSAPP_URL = 'https://wa.me/?text=Hello%20Photo%20Booth%20India%2C%20I%20would%20like%20to%20enquire%20about%20a%20photo%20booth.'
