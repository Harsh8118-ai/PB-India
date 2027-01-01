import Link from 'next/link'
import { ArrowDown, ArrowUpRight, Check, MapPin, MessageCircle } from 'lucide-react'
import { Breadcrumbs } from '@/components/site/breadcrumbs'
import { CityMobileActions } from '@/components/site/city-mobile-actions'
import { CtaLink } from '@/components/site/cta'
import { EnquiryLink, resolveEnquiry } from '@/components/site/enquiry-link'
import { Faq } from '@/components/site/faq'
import { MediaFrame } from '@/components/site/media-frame'
import { getPost } from '@/data/blogs'
import { cities, cityPath } from '@/data/cities'
import { getProductOrThrow, products, productPath } from '@/data/products'
import { crumbs } from '@/lib/breadcrumbs'
import { pricingPath } from '@/lib/pricing'
import type { City } from '@/types/city'
import type { CityExperienceContent, CityExperienceEvent } from '@/types/city-experience'
import type { Product, Step } from '@/types/product'

const container = 'mx-auto max-w-7xl px-4 sm:px-5 md:px-8'
const spacing = 'py-10 md:py-16 lg:py-24'
const heading = 'font-serif text-[clamp(1.875rem,8vw,2.25rem)] leading-[1.12] text-balance md:text-5xl lg:text-6xl'
const smallHeading = 'font-sans text-lg font-semibold leading-snug tracking-tight md:text-xl'
const body = 'text-base leading-relaxed text-muted-foreground'
const button = 'min-h-11 min-w-0 gap-2 rounded-lg px-3 text-sm font-semibold normal-case leading-snug tracking-normal'
const actionLink = 'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline underline-offset-4'

type CityRef = Pick<City, 'slug' | 'name'>

function PricingButton({ city, product, location, light = false }: { city: CityRef; product?: Product; location: string; light?: boolean }) {
  return (
    <CtaLink href={pricingPath({ city: city.slug, booth: product?.slug })} prefetch={false}
      variant={light ? 'outline-light' : 'outline'} arrow={false} className={button}
      track={{ event: 'pricing_click', city: city.slug, booth: product?.slug, intent: 'rent', location }}>
      Check pricing{product && <span className="sr-only"> for {product.name} in {city.name}</span>}
    </CtaLink>
  )
}

function QuoteButton({ city, product, location, eventType, light = false, compact = false }: { city: CityRef; product?: Product; location: string; eventType?: string; light?: boolean; compact?: boolean }) {
  const quote = resolveEnquiry({ intent: 'rent', city, product, eventType })
  return (
    <EnquiryLink intent="rent" city={city} product={product} location={location}
      eventType={eventType} context={eventType ? `Event type: ${eventType}` : undefined}
      variant={light ? 'light' : 'primary'} arrow={false} className={button}>
      <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
      {compact ? 'Get quote' : quote.external ? 'Get quote on WhatsApp' : 'Request a quote'}
      {compact && product && <span className="sr-only"> for {product.name}{quote.external ? ' on WhatsApp' : ''}</span>}
    </EnquiryLink>
  )
}

function StepGrid({ items, dark = false }: { items: Step[]; dark?: boolean }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 md:gap-4">
      {items.map(item => (
        <div key={item.title} className={`rounded-lg border p-4 md:p-5 ${dark ? 'border-background/25' : 'border-border bg-card'}`}>
          <h3 className={smallHeading}>{item.title}</h3>
          <p className={`mt-2 text-sm leading-relaxed ${dark ? 'text-background/85' : 'text-muted-foreground'}`}>{item.text}</p>
        </div>
      ))}
    </div>
  )
}

function BoothCard({ product, city, note, fit, featured = false }: { product: Product; city: CityRef; note: string; fit?: string; featured?: boolean }) {
  const location = `city-list:${city.slug}:${product.slug}`
  return (
    <article className="flex min-w-0 flex-col gap-3 rounded-xl border border-border bg-card p-3 md:p-4">
      <div className={`min-w-0 ${featured && product.image ? 'grid grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)] items-start gap-3 md:gap-4' : ''}`}>
        {featured && product.image && (
          <figure className="min-w-0">
            <MediaFrame image={product.image} sizes="(min-width: 1280px) 220px, (min-width: 768px) 18vw, 32vw"
              className="aspect-[4/5] rounded-lg" />
            {product.image.kind === 'illustration' && <figcaption className="mt-1 text-center text-[11px] leading-tight text-muted-foreground">Illustration</figcaption>}
          </figure>
        )}
        <div className="flex min-w-0 flex-col gap-2">
          <h3 className={smallHeading}>
            {product.name}
          </h3>
          {fit && <p className="text-xs font-semibold leading-relaxed text-olive-deep">{fit}</p>}
          <p className="text-sm leading-relaxed text-muted-foreground">{note}</p>
          <Link href={productPath(product.slug)} prefetch={false} className="inline-flex min-h-11 items-center gap-1 self-start text-sm font-semibold text-olive-deep underline underline-offset-4" data-track="product_card_click" data-track-location={location} data-track-city={city.slug} data-track-booth={product.slug}>
            View details<span className="sr-only"> about {product.name}</span><ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="mt-auto grid grid-cols-2 gap-2">
        <QuoteButton city={city} product={product} location={location} compact />
        <PricingButton city={city} product={product} location={location} />
      </div>
    </article>
  )
}

function EventSection({ event, city }: { event: CityExperienceEvent; city: CityRef }) {
  const dark = event.id === 'corporate'
  const recommended = event.recommendations.map(getProductOrThrow)
  return (
    <section id={event.id} aria-labelledby={`${event.id}-heading`} className={dark ? 'bg-foreground text-background' : 'border-b border-border'}>
      <div className={`${container} ${spacing} grid gap-6 md:gap-10 lg:grid-cols-2 lg:items-start`}>
        <div className="flex min-w-0 flex-col gap-4">
          <h2 id={`${event.id}-heading`} className={heading}>{event.heading}</h2>
          <p className={dark ? 'text-base leading-relaxed text-background/85' : body}>{event.description}</p>
          <div className="flex flex-wrap gap-2" aria-label="Recommended experiences">
            {recommended.map(product => (
              <Link key={product.slug} href={productPath(product.slug)} prefetch={false}
                className={`inline-flex min-h-11 items-center gap-1 rounded-lg border px-3 text-sm font-medium ${dark ? 'border-background/45 hover:bg-background/10' : 'border-border hover:bg-secondary'}`}>
                {product.shortName}<span className="sr-only"> photo booth</span><ArrowUpRight className="size-3 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <div className="grid gap-2 sm:flex sm:flex-wrap">
            <QuoteButton city={city} eventType={event.eventType} location={`city-${event.id}:${city.slug}`} light={dark} />
            <PricingButton city={city} location={`city-${event.id}:${city.slug}`} light={dark} />
          </div>
          {event.image && <MediaFrame image={event.image} showTag sizes="(min-width: 1280px) 585px, (min-width: 1024px) 45vw, calc(100vw - 32px)" className="aspect-[16/10] rounded-xl" />}
        </div>
        <StepGrid items={event.planning} dark={dark} />
      </div>
    </section>
  )
}

/** Opt-in, data-driven city landing composition. Uses existing static city
 * routes, SEO and analytics; no client-only components or extra requests
 * beyond the existing shared site links and responsive media. */
export function ExperienceLanding({ city, content }: { city: City; content: CityExperienceContent }) {
  const cityRef = { slug: city.slug, name: city.name }
  const featured = content.featured.map(item => ({ ...item, product: getProductOrThrow(item.slug) }))
  const remaining = products.filter(product => !featured.some(item => item.slug === product.slug))
  const noteFor = (product: Product) => city.productNotes.find(item => item.slug === product.slug)?.note ?? product.summary
  const gallery = content.gallery.filter(image => image.kind === 'photo')
  const nearby = city.nearby.flatMap(slug => cities.find(item => item.slug === slug) ?? [])
  const guides = content.guideSlugs.flatMap(slug => getPost(slug) ?? [])
  const heroImage = content.heroImage ?? city.image

  return (
    <>
      <section aria-labelledby="city-experience-heading" className="border-b border-border">
        <div className={`${container} grid gap-5 py-5 md:gap-8 md:py-12 ${heroImage ? 'lg:grid-cols-2 lg:items-center lg:gap-12' : ''}`}>
          <div className="flex min-w-0 flex-col gap-3.5 md:gap-5">
            <Breadcrumbs items={crumbs.city(city)} />
            <h1 id="city-experience-heading" className="font-serif text-[clamp(2.25rem,9.5vw,3.25rem)] leading-[1.05] text-balance md:text-6xl xl:text-7xl">{content.heroHeading}</h1>
            <p className={`${body} max-w-xl md:text-lg`}>{city.tagline}</p>
            <div className="grid gap-2 sm:flex sm:flex-wrap">
              <QuoteButton city={cityRef} location={`city-hero:${city.slug}`} />
              <PricingButton city={cityRef} location={`city-hero:${city.slug}`} />
            </div>
            <a href="#booths" className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-olive-deep underline underline-offset-4">
              Explore photo booths <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <MapPin className="size-4 shrink-0 text-olive-deep" aria-hidden="true" />
              Serving {city.name}; event availability and venue logistics confirmed by enquiry.
            </p>
          </div>
          {heroImage && <MediaFrame image={heroImage} showTag priority sizes="(min-width: 1280px) 590px, (min-width: 1024px) 46vw, calc(100vw - 32px)" className="aspect-[16/10] rounded-tl-[2.5rem] rounded-br-xl lg:aspect-[5/4] lg:rounded-tl-[6rem]" />}
        </div>
      </section>

      <section aria-labelledby="city-event-heading" className="bg-card">
        <div className={`${container} py-6 md:py-12`}>
          <h2 id="city-event-heading" className="font-serif text-3xl md:text-4xl">What are you planning?</h2>
          <div className="mt-4 grid gap-2 md:grid-cols-3 md:gap-3">
            {content.events.map(event => (
              <a key={event.id} href={`#${event.id}`} className="flex min-h-16 items-center justify-between gap-3 rounded-lg border border-border bg-background p-4 transition-colors hover:border-olive-deep">
                <div className="min-w-0">
                  <h3 className={smallHeading}>{event.navLabel}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{event.navDescription}</p>
                </div>
                <ArrowUpRight className="size-4 shrink-0 text-olive-deep" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="booths" aria-labelledby="city-booths-heading" className="bg-secondary/60">
        <div className={`${container} ${spacing}`}>
          <h2 id="city-booths-heading" className={heading}>Explore photo booths in {city.name}</h2>
          <p className={`mt-3 max-w-2xl ${body}`}>{city.intro[1] ?? city.tagline}</p>
          <div className="mt-6 grid gap-3 md:grid-cols-2 md:gap-5">
            {featured.map(({ product, fit }) => <BoothCard key={product.slug} product={product} city={cityRef} note={noteFor(product)} fit={fit} featured />)}
          </div>
          {remaining.length > 0 && (
            <>
              <h3 className="mt-8 font-serif text-3xl md:mt-12 md:text-4xl">More photo booth experiences</h3>
              <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {remaining.map(product => <BoothCard key={product.slug} product={product} city={cityRef} note={noteFor(product)} />)}
              </div>
            </>
          )}
          <Link href="/products" prefetch={false} className={`mt-4 text-olive-deep ${actionLink}`}>View all photo booths <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
        </div>
      </section>

      <section id="pricing" aria-labelledby="city-pricing-heading">
        <div className={`${container} ${spacing} grid gap-6 lg:grid-cols-2 lg:gap-12`}>
          <div className="flex flex-col gap-4">
            <h2 id="city-pricing-heading" className={heading}>How much does a photo booth rental cost in {city.name}?</h2>
            <p className={body}>{content.pricingIntro}</p>
            <div className="grid gap-2 sm:flex sm:flex-wrap">
              <PricingButton city={cityRef} location={`city-pricing:${city.slug}`} />
              <QuoteButton city={cityRef} location={`city-pricing:${city.slug}`} />
            </div>
          </div>
          <StepGrid items={content.pricingFactors} />
        </div>
      </section>

      {content.events.map(event => <EventSection key={event.id} event={event} city={cityRef} />)}

      <section aria-labelledby="city-principles-heading" className="bg-olive-soft">
        <div className={`${container} ${spacing} grid gap-6 lg:grid-cols-2 lg:gap-12`}>
          <h2 id="city-principles-heading" className={heading}>Designed around your event</h2>
          <StepGrid items={content.principles} />
        </div>
      </section>

      {gallery.length > 0 && (
        <section aria-labelledby="city-gallery-heading" className="bg-card">
          <div className={`${container} ${spacing}`}>
            <h2 id="city-gallery-heading" className={heading}>Experiences and installations</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map(image => <MediaFrame key={image.src} image={image} sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, calc(100vw - 32px)" className="aspect-[4/3] rounded-xl" />)}
            </div>
          </div>
        </section>
      )}

      <section id="service-areas" aria-labelledby="city-areas-heading">
        <div className={`${container} ${spacing} grid gap-6 lg:grid-cols-2 lg:gap-12`}>
          <div>
            <h2 id="city-areas-heading" className={heading}>Photo booth services across {city.name}</h2>
            <p className={`mt-3 ${body}`}>{city.intro[0]}</p>
            <ul className="mt-5 divide-y divide-border border-y border-border">
              {content.areas.map(area => (
                <li key={area.name} className="flex items-start gap-3 py-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-olive-deep" aria-hidden="true" />
                  <div>
                    <h3 className="font-sans text-base font-semibold">{area.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{area.context}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="self-start rounded-xl border border-border bg-card p-5 md:p-6">
            <h3 className={smallHeading}>Before booking your venue setup</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {city.venueSetup.map(item => (
                <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-olive-deep" aria-hidden="true" />{item}</li>
              ))}
            </ul>
            <p className="mt-4 border-t border-border pt-4 text-sm font-medium leading-relaxed">{city.bookingNote}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card" aria-labelledby="city-purchase-heading">
        <div className={`${container} flex flex-col gap-4 py-7 md:py-10 lg:flex-row lg:items-center lg:justify-between`}>
          <div className="max-w-3xl">
            <h2 id="city-purchase-heading" className="font-sans text-xl font-semibold md:text-2xl">Looking to buy photo booth equipment?</h2>
            <p className={`mt-2 ${body}`}>{content.purchaseDescription}</p>
          </div>
          <EnquiryLink intent="purchase" city={cityRef} location={`city-buy:${city.slug}`} variant="outline" arrow={false} className={`${button} self-start lg:shrink-0`}>Request purchase information</EnquiryLink>
        </div>
      </section>

      <Faq items={city.faqs} title={`Frequently asked questions about photo booth rentals in ${city.name}`} tone="band" compact />

      <section aria-label="Related locations and planning guides">
        <div className={`${container} grid gap-7 py-8 md:grid-cols-2 md:py-14`}>
          <div>
            <h2 className="font-sans text-xl font-semibold">Nearby service locations</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {nearby.map(item => <li key={item.slug}><Link href={cityPath(item.slug)} prefetch={false} className="inline-flex min-h-11 items-center rounded-md border border-border px-3 text-sm font-medium hover:bg-secondary">{item.name}</Link></li>)}
            </ul>
            <Link href="/locations" prefetch={false} className={`mt-2 text-olive-deep ${actionLink}`}>All service locations</Link>
          </div>
          <div>
            <h2 className="font-sans text-xl font-semibold">Planning guides</h2>
            <ul className="mt-2 divide-y divide-border">
              {guides.map(post => <li key={post.slug}><Link href={`/blog/${post.slug}`} prefetch={false} className="flex min-h-11 items-center justify-between gap-3 py-2 text-sm font-medium hover:underline">{post.title}<ArrowUpRight className="size-4 shrink-0 text-olive-deep" aria-hidden="true" /></Link></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="city-final-heading" className="bg-foreground text-background">
        <div className={`${container} flex flex-col gap-4 py-10 md:py-16`}>
          <h2 id="city-final-heading" className={heading}>Plan your next experience in {city.name}.</h2>
          <p className="max-w-2xl text-base leading-relaxed text-background/85">Share your event date, venue, preferred booth and creative requirements. We will discuss availability and a quote suited to your event.</p>
          <div className="grid gap-2 sm:flex sm:flex-wrap">
            <QuoteButton city={cityRef} location={`city-final:${city.slug}`} light />
            <PricingButton city={cityRef} location={`city-final:${city.slug}`} light />
          </div>
        </div>
      </section>
      <CityMobileActions city={cityRef} />
    </>
  )
}
