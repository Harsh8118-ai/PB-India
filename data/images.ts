import type { SiteImage } from '@/types/product'

/**
 * Image registry.
 *
 * Every current image is an AI-generated illustration used as a temporary
 * stand-in. They are flagged `kind: 'illustration'` so the UI discloses them
 * and they are never presented as genuine customer-event photography.
 *
 * TO REPLACE WITH REAL PHOTOGRAPHY: swap `src`/`alt` and change `kind` to
 * 'photo'. Nothing else in the codebase needs to change.
 */

const illustration = (src: string, width: number, height: number, alt: string): SiteImage => ({ src, width, height, alt: `Illustration: ${alt}`, kind: 'illustration' })

export const images = {
  // Products
  p360: illustration('/images/products/360-photo-booth-illustration.webp', 864, 1152, 'guests posing on a 360 photo booth platform as a camera arm rotates around them at an evening event'),
  pAi: illustration('/images/products/ai-photo-booth-illustration.webp', 1344, 756, 'a guest using an AI photo booth with a touchscreen showing a stylised portrait'),
  pDslr: illustration('/images/products/dslr-photo-booth-illustration.webp', 864, 1152, 'a studio-style DSLR photo booth with a camera, soft lighting and a plain backdrop'),
  pMagazine: illustration('/images/products/magazine-photo-booth-illustration.webp', 1344, 756, 'a guest posing inside a life-size magazine cover frame at a gala'),
  pMirror: illustration('/images/products/mirror-photo-booth-illustration.webp', 864, 1152, 'a tall framed mirror photo booth in an ivory banquet hall'),
  pVintage: illustration('/images/products/vintage-photo-booth-illustration.webp', 1024, 1024, 'a vintage wooden photo booth cabin with a velvet curtain in a heritage courtyard'),

  // Home / editorial
  hero: illustration('/images/home/hero-ivory-booth-wedding-illustration.webp', 864, 1152, 'a couple laughing in front of an ivory photo booth draped with jasmine and marigold at a wedding reception'),
  intro: illustration('/images/home/brand-intro-illustration.webp', 864, 1152, 'guests gathered around a photo booth at an elegant celebration'),
  rental: illustration('/images/home/event-rental-illustration.webp', 1344, 756, 'a photo booth set up at an event venue for a rental booking'),
  purchase: illustration('/images/home/booth-equipment-studio-illustration.webp', 1152, 864, 'an ivory photo booth kiosk with camera, ring light and touchscreen beside a printer'),
  galleryWedding: illustration('/images/home/wedding-photo-strip-illustration.webp', 864, 1152, 'a bride and friends laughing over a fresh photo strip'),
  galleryCorporate: illustration('/images/home/corporate-booth-installation-illustration.webp', 1344, 756, 'a branded photo booth installation at a corporate convention'),
  galleryGarden: illustration('/images/home/garden-party-floral-booth-illustration.webp', 864, 1152, 'a floral arch photo booth set at an outdoor garden party'),
  galleryFamily: illustration('/images/home/family-at-photo-booth-illustration.webp', 1344, 756, 'three generations of a family posing together at a photo booth'),

  // Delhi-specific event image slots: replace independently when original photography arrives.
  delhiHero: illustration('/images/home/hero-ivory-booth-wedding-illustration.webp', 864, 1152, 'a couple laughing in front of an ivory photo booth draped with flowers at a wedding reception'),
  delhiSocial: illustration('/images/products/magazine-photo-booth-illustration.webp', 1344, 756, 'a guest posing inside a life-size magazine cover frame'),
  delhiCorporate: illustration('/images/home/corporate-booth-installation-illustration.webp', 1344, 756, 'a branded photo booth installation at a corporate convention'),
  delhiWedding: illustration('/images/home/wedding-photo-strip-illustration.webp', 864, 1152, 'a bride and friends laughing over a fresh photo strip'),
  delhiPurchase: illustration('/images/home/booth-equipment-studio-illustration.webp', 1152, 864, 'an ivory photo booth kiosk with camera and printer'),

  // Cities (landmark illustrations)
  cityDelhi: illustration('/images/cities/delhi-india-gate-illustration.webp', 864, 1152, 'India Gate in New Delhi at dawn'),
  cityMumbai: illustration('/images/cities/mumbai-marine-drive-illustration.webp', 864, 1152, 'Marine Drive in Mumbai at dusk'),
  cityBengaluru: illustration('/images/cities/bengaluru-palace-illustration.webp', 864, 1152, 'Bangalore Palace among trees'),
  cityJaipur: illustration('/images/cities/jaipur-hawa-mahal-illustration.webp', 864, 1152, 'Hawa Mahal in Jaipur'),
  cityPune: illustration('/images/cities/pune-shaniwar-wada-illustration.webp', 864, 1152, 'the gate of Shaniwar Wada in Pune'),
  cityHyderabad: illustration('/images/cities/hyderabad-charminar-illustration.webp', 864, 1152, 'Charminar in Hyderabad at dusk'),
} as const satisfies Record<string, SiteImage>
