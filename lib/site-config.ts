/**
 * Central site configuration.
 *
 * Contact details, social URLs and analytics IDs are read from environment
 * variables so they can be replaced without touching components. Until they
 * are supplied, the helpers below return `null` and the UI hides or disables
 * the related feature instead of rendering a broken link.
 */

const PLACEHOLDER_PHONE = '9548558853'
const PLACEHOLDER_EMAIL = 'indianbooths@gmail.com'

const rawWhatsApp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? PLACEHOLDER_PHONE
const rawEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? PLACEHOLDER_EMAIL

export const siteConfig = {
  name: 'Indian Booths',
  url: 'https://indianbooths.com',
  locale: 'en_IN',
  language: 'en-IN',
  tagline: 'Photo booth experiences, rentals and equipment across India',
  description:
    'Indian Booths is a photo booth discovery, rental and equipment platform for India. Explore nine photo booth formats for weddings, corporate events and celebrations, or enquire about buying a booth.',
  baseLocation: 'Delhi NCR',
  contact: {
    whatsappNumber: rawWhatsApp,
    email: rawEmail,
  },
  social: {
    instagram: {
      name: 'Instagram',
      handle: '@indianbooths',
      url: process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/indianbooths/',
    },
    threads: {
      name: 'Threads',
      handle: '@indianbooths',
      url: process.env.NEXT_PUBLIC_THREADS_URL || 'https://www.threads.com/@indianbooths',
    },
    linkedin: {
      name: 'LinkedIn',
      handle: 'Indian Booths',
      // Intentionally empty until the real company-page URL is confirmed.
      url: process.env.NEXT_PUBLIC_LINKEDIN_URL || '',
    },
  },
  analytics: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || '',
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID || '',
  },
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  assets: {
    /** PLACEHOLDER — replace with the final IB monogram logo. */
    logo: '/images/brand/indian-booths-logo-placeholder.png',
    /** PLACEHOLDER — replace with the final 1200×630 social sharing image. */
    ogImage: '/og-image.png',
  },
} as const

/** Digits-only WhatsApp number, or `null` while it is still a placeholder. */
export function getWhatsAppNumber(): string | null {
  const digits = rawWhatsApp.replace(/[^\d]/g, '')
  // E.164 allows up to 15 digits; anything shorter than 8 is not a usable number.
  return digits.length >= 8 && digits.length <= 15 ? digits : null
}

/** A working wa.me link, or `null` while the number is a placeholder. */
export function getWhatsAppUrl(message?: string): string | null {
  const number = getWhatsAppNumber()
  if (!number) return null
  return message ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : `https://wa.me/${number}`
}

/** Phone link for `tel:` (uses the same number as WhatsApp). */
export function getTelUrl(): string | null {
  const number = getWhatsAppNumber()
  return number ? `tel:+${number}` : null
}

export function getContactEmail(): string | null {
  const email = rawEmail.trim()
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? email : null
}

export type SocialLink = { name: string; handle: string; url: string }

/** Only socials with a real URL are returned. */
export function getSocialLinks(): SocialLink[] {
  return Object.values(siteConfig.social).filter((s) => s.url.length > 0)
}

export function absoluteUrl(path = '/'): string {
  if (path === '/' || path === '') return siteConfig.url
  return `${siteConfig.url}${path.startsWith('/') ? path : `/${path}`}`
}
