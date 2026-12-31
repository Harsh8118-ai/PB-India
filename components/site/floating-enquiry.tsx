import { MessageCircle } from 'lucide-react'
import { resolveEnquiry } from './enquiry-link'

/** Floating contact button: opens WhatsApp when a number is configured, otherwise the enquiry form. */
export function FloatingEnquiry() {
  const { href, external, event } = resolveEnquiry({ intent: 'general' })
  const props = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <aside aria-label="Quick enquiry" data-global-enquiry="">
      <a
        href={href}
        {...props}
        className="fixed bottom-5 right-5 z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-foreground px-5 text-xs font-semibold uppercase tracking-[0.14em] text-background shadow-sm transition-colors hover:bg-olive-deep"
        data-track={event}
        data-track-location="floating-button"
      >
        <MessageCircle className="size-4" strokeWidth={1.5} aria-hidden="true" />
        {external ? 'WhatsApp' : 'Enquire'}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    </aside>
  )
}
