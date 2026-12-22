/** @type {import('next').NextConfig} */

const CITY_PREFIX = 'photo-booth-services-in-'
const citySlugs = ['delhi', 'noida', 'gurugram', 'jaipur', 'udaipur', 'dehradun', 'chandigarh', 'mumbai', 'bengaluru', 'ahmedabad', 'gandhinagar', 'pune', 'bhopal', 'faridabad', 'hyderabad']
const productSlugs = ['360-photo-booth', 'ai-photo-booth', 'dslr-photo-booth', 'magazine-photo-booth', 'vintage-photo-booth', 'instant-photo-booth', 'mirror-photo-booth', 'strip-photo-booth', 'magnet-photo-booth']

// Booth pages from the previous "Photo Booth India" site.
const legacyBooths = {
  '360-photo-booth': '360-photo-booth',
  'magazine-photo-booth': 'magazine-photo-booth',
  'mirror-selfie-booth': 'mirror-photo-booth',
  'vintage-photo-booth': 'vintage-photo-booth',
  'ai-photo-booth': 'ai-photo-booth',
  'dslr-photo-booth': 'dslr-photo-booth',
}

const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // Source files are at most 1344px wide, so larger steps would only upscale. 384 serves small grid cards.
    deviceSizes: [384, 640, 750, 828, 1080, 1200],
  },
  async redirects() {
    return [
      // Legacy site structure
      { source: '/booths', destination: '/products', permanent: true },
      ...Object.entries(legacyBooths).map(([from, to]) => ({ source: `/booths/${from}`, destination: `/${to}`, permanent: true })),
      { source: '/enquire', destination: '/contact', permanent: true },
      { source: '/blogs', destination: '/blog', permanent: true },
      { source: '/blogs/:slug', destination: '/blog/:slug', permanent: true },
      { source: '/instant-photo/booth', destination: '/instant-photo-booth', permanent: true },

      // City slug renamed: bangalore -> bengaluru
      { source: `/${CITY_PREFIX}bangalore`, destination: `/${CITY_PREFIX}bengaluru`, permanent: true },

      // Product x city URLs (/magazine-photo-booth/delhi) were consolidated into the city landing pages.
      { source: `/:product(${productSlugs.join('|')})/bangalore`, destination: `/${CITY_PREFIX}bengaluru`, permanent: true },
      { source: `/:product(${productSlugs.join('|')})/:city(${citySlugs.join('|')})`, destination: `/${CITY_PREFIX}:city`, permanent: true },

      // Bare city URLs (/delhi, /bangalore) land on the city page.
      { source: '/bangalore', destination: `/${CITY_PREFIX}bengaluru`, permanent: true },
      { source: `/:city(${citySlugs.join('|')})`, destination: `/${CITY_PREFIX}:city`, permanent: true },
    ]
  },
}

export default nextConfig
