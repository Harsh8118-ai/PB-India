import { IndianRupee, MessageCircle } from 'lucide-react'
import { CtaLink } from './cta'
import { resolveEnquiry } from './enquiry-link'
import { pricingPath } from '@/lib/pricing'

/** Homepage and city pages opt in to a contextual server-rendered conversion
 * bar. No additional client state, third-party widgets or requests. */
function MobileActions({ city }: { city?: { slug: string; name: string } }) {
  const quote = resolveEnquiry({ intent: 'rent', city })
  const location = city ? `city-mobile-bar:${city.slug}` : 'home-mobile-bar'
  const buttonClass = 'min-h-12 min-w-0 gap-2 rounded-lg px-2 text-sm font-semibold normal-case leading-tight tracking-normal'
  return (
    <aside
      aria-label={city ? `Quick actions for photo booth rental in ${city.name}` : 'Quick actions for photo booth rental'}
      data-mobile-actions=""
      data-city-mobile-actions={city ? '' : undefined}
      data-home-mobile-actions={city ? undefined : ''}
      className="city-mobile-actions fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background md:hidden"
    >
      <div className="mx-auto grid max-w-xl grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2">
        <CtaLink
          href={pricingPath({ city: city?.slug })}
          prefetch={false}
          variant="outline"
          arrow={false}
          className={buttonClass}
          track={{ event: 'pricing_click', location, city: city?.slug, intent: 'rent' }}
        >
          <IndianRupee className="size-4 shrink-0" aria-hidden="true" />
          Pricing{city && <span className="sr-only"> in {city.name}</span>}
        </CtaLink>
        <CtaLink
          href={quote.href}
          external={quote.external}
          arrow={false}
          className={buttonClass}
          track={{ event: quote.event, location, city: city?.slug, intent: 'rent', channel: quote.external ? 'whatsapp' : 'form' }}
        >
          <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
          {quote.external ? 'WhatsApp quote' : 'Get a quote'}{city && <span className="sr-only"> for {city.name}</span>}
        </CtaLink>
      </div>
    </aside>
  )
}

export function CityMobileActions({ city }: { city: { slug: string; name: string } }) {
  return <MobileActions city={city} />
}

export function HomeMobileActions() {
  return <MobileActions />
}
