/**
 * Central site configuration.
 *
 * Contact details, social URLs and analytics IDs are read from environment
 * variables so they can be replaced without touching components. Use the
 * owner's confirmed business number when no deployment value is supplied;
 * invalid explicit contact values are not used to generate links.
 */

const DEFAULT_WHATSAPP_NUMBER = '919548558853'
const DEFAULT_CONTACT_EMAIL = 'indianbooths@gmail.com'

const rawWhatsApp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || DEFAULT_WHATSAPP_NUMBER
const rawEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || DEFAULT_CONTACT_EMAIL

export const siteConfig = {
  name: 'Indian Booths',
  url: 'https://indianbooths.com',
  locale: 'en_IN',
  language: 'en-IN',
  tagline: 'Photo booth experiences, rentals and equipment across India',
  description:
    'Indian Booths offers premium photo booth rentals and equipment across India, with experiences for corporate events, brand activations, luxury weddings and celebrations.',
  baseLocation: 'Delhi NCR',
  contact: {
    whatsappNumber: normalizeWhatsAppNumber(rawWhatsApp),
    email: rawEmail,
  },
  social: {
    instagram: {
      name: 'Instagram',
      handle: '@indianbooths',
      url: process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/indianbooths/',
    },
    facebook: {
      name: 'Facebook',
      handle: '@indianbooths',
      url: 'https://www.facebook.com/indianbooths',
    },
    threads: {
      name: 'Threads',
      handle: '@indianbooths',
      url: process.env.NEXT_PUBLIC_THREADS_URL || 'https://www.threads.com/@indianbooths',
    },
    linkedin: {
      name: 'LinkedIn',
      handle: 'Indian Booths',
      url: process.env.NEXT_PUBLIC_LINKEDIN_URL || '',
    },
  },
  analytics: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || '',
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID || '',
  },
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  assets: {
    logo: '/images/brand/indian-booths-logo.webp',
    ogImage: '/og-image.png',
  },
} as const

/** Normalize Indian mobile inputs while respecting explicitly international numbers.
 * Basic E.164 syntax only; this does not check whether a number has WhatsApp. */
function normalizeWhatsAppNumber(value: string): string | null {
  const trimmed = value.trim()
  if (!/^\+?[\d\s().-]+$/.test(trimmed)) return null

  let digits = trimmed.replace(/[^\d]/g, '')
  const international = trimmed.startsWith('+') || digits.startsWith('00')
  if (digits.startsWith('00')) digits = digits.slice(2)

  if (!international) {
    if (/^0[6-9]\d{9}$/.test(digits)) digits = digits.slice(1)
    if (/^[6-9]\d{9}$/.test(digits)) digits = `91${digits}`
  }
  // India uses country code 91 and a ten-digit national number here.
  if (digits.startsWith('91') && digits.length !== 12) return null
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : null
}

export function getWhatsAppNumber(): string | null {
  return siteConfig.contact.whatsappNumber
}

/** A working wa.me link, or `null` when the number is invalid. */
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
