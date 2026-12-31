import type { ComponentProps } from 'react'
import { CtaLink, TextLink } from './cta'
import { buildEnquiryMessage, enquiryFormPath, type EnquiryIntent } from '@/lib/whatsapp'
import { getWhatsAppUrl } from '@/lib/site-config'

interface Props {
  intent?: EnquiryIntent
  product?: { slug: string; name: string }
  city?: { slug: string; name: string }
  /** Extra line appended to the message, e.g. "Event type: Weddings & Receptions". */
  context?: string
  eventType?: string
  /** Analytics location label. */
  location: string
  children: React.ReactNode
  /** Render as a bordered button (default) or an underlined text link. */
  as?: 'button' | 'text'
  variant?: ComponentProps<typeof CtaLink>['variant']
  size?: 'sm' | 'md'
  arrow?: boolean
  className?: string
}

/** Resolves the destination for an enquiry: a WhatsApp deep link with a contextual message, or the prefilled form while no number is configured. */
export function resolveEnquiry({ intent = 'general', product, city, context, eventType }: Pick<Props, 'intent' | 'product' | 'city' | 'context' | 'eventType'>) {
  const message = buildEnquiryMessage({ intent, product: product?.name, city: city?.name, context })
  const whatsapp = getWhatsAppUrl(message)
  if (whatsapp) return { href: whatsapp, external: true, event: 'whatsapp_click' }
  const event = intent === 'rent' ? 'rental_cta_click' : intent === 'purchase' ? 'purchase_cta_click' : 'enquiry_cta_click'
  return { href: enquiryFormPath({ intent, productSlug: product?.slug, citySlug: city?.slug, eventType }), external: false, event }
}

/**
 * Server component. Every enquiry CTA on the site goes through here so the
 * message is generated in one place and a placeholder phone number can never
 * produce a broken WhatsApp link.
 */
export function EnquiryLink({ intent = 'general', product, city, context, eventType, location, children, as = 'button', variant, size, arrow, className }: Props) {
  const { href, external, event } = resolveEnquiry({ intent, product, city, context, eventType })
  const track = { event, location, intent, city: city?.slug, booth: product?.slug, channel: external ? 'whatsapp' : 'form', eventType }
  if (as === 'text') {
    return (
      <TextLink href={href} external={external} track={track} className={className}>
        {children}
      </TextLink>
    )
  }
  return (
    <CtaLink href={href} external={external} track={track} variant={variant} size={size} arrow={arrow} className={className}>
      {children}
    </CtaLink>
  )
}
