import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/site/page-hero'
import { EnquiryLink } from '@/components/site/enquiry-link'
import { cities, cityPath, getCity } from '@/data/cities'
import { getProduct, products, productPath } from '@/data/products'
import { JsonLd } from '@/components/seo/json-ld'
import { breadcrumbListSchema } from '@/lib/structured-data'
import { buildMetadata } from '@/lib/metadata'

// Conversion utility only until verified pricing is published. Query combinations
// do not compete with the indexable city, product and rental-cost guide pages.
export const metadata: Metadata = buildMetadata({
  title: 'Photo Booth Rental Pricing',
  description: 'Choose a photo booth and event location to explore rental pricing and request a personalised quote from Indian Booths.',
  path: '/pricing',
  noindex: true,
})

type Search = { booth?: string | string[]; city?: string | string[] }
const crumbs = [{ name: 'Pricing' }]
const selectClass = 'min-h-12 w-full rounded-lg border border-input bg-background px-3 py-3 text-base text-foreground focus-visible:outline-2 focus-visible:outline-olive-deep'

export default async function PricingPage({ searchParams }: { searchParams: Promise<Search> }) {
  const requested = await searchParams
  const product = typeof requested.booth === 'string' ? getProduct(requested.booth) : undefined
  const city = typeof requested.city === 'string' ? getCity(requested.city) : undefined

  return (
    <>
      <JsonLd data={breadcrumbListSchema(crumbs)} />
      <PageHero eyebrow="Rental pricing" title={<>Find the right booth for your event</>} intro="Select your experience and event city to request a tailored rental quote." crumbs={crumbs} />

      <section className="mx-auto grid max-w-7xl items-start gap-8 px-5 pb-20 md:px-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-14" aria-label="Photo booth pricing options">
        {/* A native GET selector: no contact details, hydration or lead submission. */}
        <form action="/pricing" method="get" className="flex flex-col gap-6 rounded-xl border border-border bg-card p-5 sm:p-7">
          <h2 className="font-sans text-xl font-semibold tracking-tight md:text-2xl">Choose your booth and location</h2>
          <div className="flex flex-col gap-2">
            <label htmlFor="pricing-booth" className="text-sm font-semibold">Photo booth</label>
            <select id="pricing-booth" name="booth" defaultValue={product?.slug ?? ''} required className={selectClass}>
              <option value="">Select a photo booth</option>
              {products.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="pricing-city" className="text-sm font-semibold">Event city</label>
            <select id="pricing-city" name="city" defaultValue={city?.slug ?? ''} required className={selectClass}>
              <option value="">Select an event city</option>
              {cities.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}
            </select>
          </div>
          <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-3 bg-primary px-5 text-xs font-semibold uppercase tracking-[0.13em] text-primary-foreground hover:bg-primary/85">Check pricing options <ArrowRight className="size-4" aria-hidden="true" /></button>
        </form>

        <div className="flex flex-col gap-6 rounded-xl border border-border bg-card p-6 sm:p-8">
          {product && city ? (
            <>
              <div className="flex flex-col gap-3">
                <p className="eyebrow">Your selection</p>
                <h2 className="font-serif text-3xl leading-tight text-balance md:text-5xl">{product.name} rental in {city.name}</h2>
                <p className="text-base leading-relaxed text-muted-foreground">{product.summary}</p>
              </div>
              <div className="rounded-lg bg-olive-soft p-5">
                <h3 className="font-sans text-lg font-semibold">Request your event price</h3>
                <p className="mt-2 text-sm leading-relaxed">Online rates for this combination are not published yet. The quotation depends on your event duration, setup, customisation and deliverables.</p>
              </div>
              <EnquiryLink intent="rent" product={product} city={city} location="pricing-result" className="self-start">Get price on WhatsApp</EnquiryLink>
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-olive-deep">
                <Link href={productPath(product.slug)} className="underline underline-offset-4">Explore {product.name}</Link>
                <Link href={cityPath(city.slug)} className="underline underline-offset-4">Photo booth rentals in {city.name}</Link>
              </div>
            </>
          ) : (
            <>
              <h2 className="font-serif text-3xl md:text-4xl">Pricing tailored to your event</h2>
              <p className="text-base leading-relaxed text-muted-foreground">Choose a booth and city to see the selection and get a quote without filling in contact information.</p>
              <Link href="/blog/photo-booth-rental-cost-in-india" className="self-start text-sm font-medium text-olive-deep underline underline-offset-4">Understand what affects rental pricing</Link>
            </>
          )}
        </div>
      </section>
    </>
  )
}
