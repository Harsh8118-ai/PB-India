import Link from 'next/link'
import type { City } from '@/types/city'
import { EnquiryLink } from '@/components/site/enquiry-link'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'
import { SplitHero } from '@/components/site/split-hero'
import { JsonLd } from '@/components/seo/json-ld'
import { ProductGrid } from '@/components/products/product-grid'
import { CityBoothEnquiries } from './city-booth-enquiries'
import { cities, cityPath } from '@/data/cities'
import { getEventType } from '@/data/events'
import { getPost } from '@/data/blogs'
import { products } from '@/data/products'
import { cityServiceSchema } from '@/lib/structured-data'

const process = [
  { title: 'Share your plan', text: 'Send your date, venue, event type and guest count, or tell us who you plan to serve if you are buying.' },
  { title: 'Choose a format', text: 'Pick from the nine booths above, or tell us your goal and we will suggest options.' },
  { title: 'Receive a quote', text: 'A rental quote covers duration, customisation and logistics. A purchase quote covers the configuration and any upgrades.' },
  { title: 'Confirm and prepare', text: 'You approve any custom design proofs, we confirm setup details with your venue and, for rentals, deliver and run the booth.' },
]

export function CityPage({ city }: { city: City }) {
  const cityRef = { slug: city.slug, name: city.name }
  const events = city.eventSlugs.map(getEventType).filter((e): e is NonNullable<typeof e> => Boolean(e))
  const nearby = city.nearby.map((slug) => cities.find((c) => c.slug === slug)).filter((c): c is NonNullable<typeof c> => Boolean(c))
  const noteFor = (slug: string) => city.productNotes.find((n) => n.slug === slug)?.note ?? ''
  const guides = [
    city.eventSlugs.includes('weddings') ? getPost('best-photo-booth-ideas-for-luxury-weddings') : undefined,
    city.eventSlugs.includes('corporate-events') ? getPost('how-to-choose-a-photo-booth-for-corporate-events') : undefined,
    getPost('types-of-photo-booths'),
    getPost('photo-booth-rental-cost-in-india'),
  ].filter((g): g is NonNullable<typeof g> => Boolean(g))

  return (
    <>
      <JsonLd data={cityServiceSchema(city)} />

      <SplitHero
        crumbs={[{ name: 'Locations', href: '/locations' }, { name: city.name }]}
        eyebrow={city.state}
        title={
          <>
            Photo booth services in <em className="text-olive">{city.name}</em>
          </>
        }
        text={city.tagline}
        image={city.image}
        imageLabel={city.name}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <EnquiryLink intent="rent" city={cityRef} location={`city-hero:${city.slug}`}>
            Rent in {city.name}
          </EnquiryLink>
          <EnquiryLink intent="purchase" city={cityRef} variant="outline" location={`city-hero:${city.slug}`}>
            Buy a booth
          </EnquiryLink>
        </div>
      </SplitHero>

      {/* Introduction */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-4">
          <p className="eyebrow">Events in {city.name}</p>
        </div>
        <div className="flex flex-col gap-6 lg:col-span-7 lg:col-start-6">
          <h2 className="sr-only">About photo booth rental and purchase in {city.name}</h2>
          {city.intro.map((para, i) => (
            <p key={i} className={i === 0 ? 'font-serif text-3xl leading-snug text-pretty md:text-4xl' : 'text-base leading-relaxed text-muted-foreground'}>
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* Rental and purchase services */}
      <section className="px-5 pb-20 md:px-8 lg:pb-24">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
          <article className="flex flex-col gap-6 rounded-tl-[3rem] bg-foreground p-8 text-background md:p-12">
            <p className="eyebrow on-dark">Rental in {city.name}</p>
            <h2 className="font-serif text-4xl text-balance">Rent a booth for your {city.name} event</h2>
            <p className="text-sm leading-relaxed text-background/75">
              Every format is available to rent for weddings, parties, corporate events and brand activations. Each rental is quoted for your date, venue and event, and the terms are confirmed in writing. See{' '}
              <Link href="/rent" className="underline underline-offset-4">how renting works</Link>.
            </p>
            <EnquiryLink intent="rent" city={cityRef} variant="light" className="self-start" location={`city-rent:${city.slug}`}>
              Send a rental enquiry
            </EnquiryLink>
          </article>
          <article className="flex flex-col gap-6 rounded-tr-[3rem] bg-olive-soft p-8 md:p-12">
            <p className="eyebrow">Purchase in {city.name}</p>
            <h2 className="font-serif text-4xl text-balance">Buy equipment from {city.name}</h2>
            <p className="text-sm leading-relaxed text-foreground/70">
              Photographers, event companies and entrepreneurs can enquire about owning any format. Each product page lists the proposed standard configuration and optional upgrades. See{' '}
              <Link href="/purchase" className="underline underline-offset-4">how buying works</Link>.
            </p>
            <EnquiryLink intent="purchase" city={cityRef} variant="purchase" className="self-start" location={`city-buy:${city.slug}`}>
              Request purchase information
            </EnquiryLink>
          </article>
        </div>
      </section>

      {/* All nine booth categories */}
      <section id="booths" className="bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <div className="mb-16 flex flex-col gap-6">
            <p className="eyebrow">Booths for {city.name}</p>
            <h2 className="max-w-3xl font-serif text-5xl leading-[1.05] text-balance md:text-6xl">
              All nine booths, <em className="text-olive">for {city.name}</em>
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Every format is available for rental and purchase enquiries in {city.name}. The notes below say where each one tends to fit in the city.
            </p>
          </div>
          <ProductGrid products={products} noteFor={(p) => noteFor(p.slug)} />
        </div>
      </section>

      {/* Weddings and corporate */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <article className="flex flex-col gap-5">
            <p className="eyebrow">Weddings and celebrations</p>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">{city.weddings.heading}</h2>
            <p className="text-base leading-relaxed text-muted-foreground">{city.weddings.text}</p>
          </article>
          <article className="flex flex-col gap-5">
            <p className="eyebrow">Corporate events</p>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">{city.corporate.heading}</h2>
            <p className="text-base leading-relaxed text-muted-foreground">{city.corporate.text}</p>
          </article>
        </div>
        <ul className="mt-12 flex flex-wrap items-center gap-2 border-t border-border pt-8">
          <li className="mr-2 text-xs font-semibold uppercase tracking-[0.16em] text-olive-deep">Event guides</li>
          {events.map((e) => (
            <li key={e.slug}>
              <Link href={`/rent#${e.slug}`} className="inline-flex min-h-10 items-center rounded-full border border-border bg-card px-4 text-sm transition-colors hover:border-foreground">
                {e.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Local event considerations */}
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-24">
          <div className="mb-12 flex flex-col gap-5">
            <p className="eyebrow">Local considerations</p>
            <h2 className="font-serif text-4xl md:text-5xl">What shapes events in {city.name}</h2>
          </div>
          <ul className="grid gap-8 md:grid-cols-3">
            {city.localContext.map((c) => (
              <li key={c.title} className="flex flex-col gap-3 border-t border-foreground/20 pt-5">
                <h3 className="font-serif text-2xl">{c.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Venue and setup */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-24">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <p className="eyebrow">Venue and setup</p>
          <h2 className="font-serif text-4xl md:text-5xl">Before you book in {city.name}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Well-known event areas: </span>
            {city.areas.join(', ')}. This is not a coverage limit; we confirm access for your venue and date.
          </p>
        </div>
        <ul className="flex flex-col border-t border-border lg:col-span-7">
          {city.venueSetup.map((n) => (
            <li key={n} className="border-b border-border py-5 text-base leading-relaxed">
              {n}
            </li>
          ))}
        </ul>
      </section>

      {/* Quick enquiry by booth */}
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-24">
          <div className="mb-10 flex flex-col gap-5">
            <p className="eyebrow">Quick enquiry</p>
            <h2 className="font-serif text-4xl md:text-5xl">Ask about a specific booth in {city.name}</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">Each link prepares an enquiry for WhatsApp that names the booth, the city and whether you want to rent or buy.</p>
          </div>
          <CityBoothEnquiries city={city} />
        </div>
      </section>

      {/* Booking and purchasing process */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-28">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <p className="eyebrow">Booking and buying</p>
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">
            How it works in <em className="text-olive">{city.name}</em>
          </h2>
          <p className="rounded-tr-[2rem] bg-olive-soft p-6 text-sm leading-relaxed">{city.bookingNote}</p>
        </div>
        <ol className="flex flex-col border-t border-border lg:col-span-7">
          {process.map((s, i) => (
            <li key={s.title} className="flex items-start gap-6 border-b border-border py-6">
              <span className="pt-1 text-[11px] text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-serif text-2xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Faq items={city.faqs} title={`Photo booths in ${city.name}`} tone="band" />

      {/* Internal links */}
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 lg:grid-cols-2 lg:py-24">
        <div className="flex flex-col gap-5">
          <h2 className="font-serif text-3xl md:text-4xl">Nearby cities</h2>
          <ul className="flex flex-wrap gap-2">
            {nearby.map((c) => (
              <li key={c.slug}>
                <Link href={cityPath(c.slug)} className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-5 text-sm transition-colors hover:border-foreground">
                  Photo booth services in {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/locations" className="inline-flex min-h-11 items-center rounded-full border border-border px-5 text-sm text-olive-deep transition-colors hover:border-foreground">
                All locations
              </Link>
            </li>
          </ul>
          <p className="text-sm text-muted-foreground">
            Compare every format on the <Link href="/products" className="text-olive-deep underline underline-offset-4">products page</Link>, or read about{' '}
            <Link href="/rent" className="text-olive-deep underline underline-offset-4">renting</Link> and <Link href="/purchase" className="text-olive-deep underline underline-offset-4">buying</Link>.
          </p>
        </div>
        <div className="flex flex-col gap-5">
          <h2 className="font-serif text-3xl md:text-4xl">Guides worth reading</h2>
          <ul className="flex flex-col border-t border-border">
            {guides.map((g) => (
              <li key={g.slug} className="border-b border-border">
                <Link href={`/blog/${g.slug}`} className="flex min-h-12 items-center py-3 text-base underline-offset-4 hover:underline">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta title={`Plan your event in ${city.name}.`} text={`Tell us your date, venue and the kind of event. We will confirm availability in ${city.name} and suggest a format.`} city={cityRef} location={`city-final:${city.slug}`} />
    </>
  )
}
