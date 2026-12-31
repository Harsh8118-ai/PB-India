import { IndianRupee, MessageCircle } from 'lucide-react'
import { CtaLink } from './cta'
import { resolveEnquiry } from './enquiry-link'
import { pricingPath } from '@/lib/pricing'

/** Contextual, server-rendered mobile conversion bar. No client state or extra requests. */
export function CityMobileActions({ city }: { city: { slug: string; name: string } }) {
  const quote = resolveEnquiry({ intent: 'rent', city })
  const buttonClass = 'min-h-12 min-w-0 gap-2 rounded-lg px-2 text-sm font-semibold normal-case leading-tight tracking-normal'
  return (
    <aside
      aria-label={`Quick actions for photo booth rental in ${city.name}`}
      data-city-mobile-actions=""
      className="city-mobile-actions fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background md:hidden"
    >
      <div className="mx-auto grid max-w-xl grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2">
        <CtaLink
          href={pricingPath({ city: city.slug })}
          variant="outline"
          arrow={false}
          className={buttonClass}
          track={{ event: 'pricing_click', location: `city-mobile-bar:${city.slug}`, city: city.slug, intent: 'rent' }}
        >
          <IndianRupee className="size-4 shrink-0" aria-hidden="true" />
          Pricing<span className="sr-only"> in {city.name}</span>
        </CtaLink>
        <CtaLink
          href={quote.href}
          external={quote.external}
          arrow={false}
          className={buttonClass}
          track={{ event: quote.event, location: `city-mobile-bar:${city.slug}`, city: city.slug, intent: 'rent', channel: quote.external ? 'whatsapp' : 'form' }}
        >
          <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
          {quote.external ? 'WhatsApp quote' : 'Get a quote'}<span className="sr-only"> for {city.name}</span>
        </CtaLink>
      </div>
    </aside>
  )
}
