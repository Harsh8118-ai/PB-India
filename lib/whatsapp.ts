/**
 * Contextual enquiry messages. Pure functions (no environment access) so they
 * can be used by server components, the client enquiry form and tests alike.
 *
 * Examples:
 *   buildEnquiryMessage({ intent: 'rent', product: 'Magazine Photo Booth', city: 'Delhi' })
 *   → "Hello Indian Booths, I'd like to enquire about Magazine Photo Booth rental in Delhi. …"
 */
export type EnquiryIntent = 'rent' | 'purchase' | 'general'

export interface EnquiryContext {
  intent: EnquiryIntent
  /** Display name, e.g. "Mirror Photo Booth". */
  product?: string
  /** Display name, e.g. "Mumbai". */
  city?: string
  /** Extra context, e.g. "Event type: Weddings & Receptions". */
  context?: string
}

const GREETING = 'Hello Indian Booths,'

export function buildEnquiryMessage({ intent, product, city, context }: EnquiryContext): string {
  const where = city ? ` in ${city}` : ''
  let body: string

  if (intent === 'rent') {
    body = `I’d like to enquire about ${product ?? 'photo booth'} rental${where}. Could you share availability and a quote?`
  } else if (intent === 'purchase') {
    body = `I’d like to enquire about ${product ?? 'photo booth'} purchase${where}. Could you share the configuration options and a quote?`
  } else if (product) {
    body = `I’d like to know more about the ${product}${where}.`
  } else {
    body = `I’d like to know more about your photo booths${where}.`
  }

  return [`${GREETING} ${body}`, context].filter(Boolean).join('\n')
}

/** Query string for the on-site enquiry form, used when WhatsApp is not configured. */
export function enquiryFormPath({ intent, productSlug, citySlug, eventType }: { intent: EnquiryIntent; productSlug?: string; citySlug?: string; eventType?: string }): string {
  const params = new URLSearchParams()
  if (intent !== 'general') params.set('type', intent)
  if (productSlug) params.set('booth', productSlug)
  if (citySlug) params.set('city', citySlug)
  if (eventType) params.set('eventType', eventType)
  const query = params.toString()
  return query ? `/contact?${query}` : '/contact'
}
