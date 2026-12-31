import Link from 'next/link'
import { ArrowDown, ArrowUpRight, CalendarDays, Check, MapPin } from 'lucide-react'
import { Breadcrumbs } from '@/components/site/breadcrumbs'
import { CtaLink, TextLink } from '@/components/site/cta'
import { EnquiryLink } from '@/components/site/enquiry-link'
import { Faq } from '@/components/site/faq'
import { MediaFrame } from '@/components/site/media-frame'
import { cities, cityPath } from '@/data/cities'
import { delhiPage } from '@/data/delhi-page'
import { getProductOrThrow, products, productPath } from '@/data/products'
import { crumbs } from '@/lib/breadcrumbs'
import { getContactEmail, getTelUrl } from '@/lib/site-config'
import { pricingPath } from '@/lib/pricing'
import type { City } from '@/types/city'
import type { Product } from '@/types/product'

const pageWidth = 'mx-auto max-w-7xl px-5 md:px-8'
const sectionSpace = 'py-14 md:py-20 lg:py-24'
const headingClass = 'font-serif text-4xl leading-[1.1] text-balance md:text-5xl lg:text-6xl'
const bodyClass = 'text-base leading-relaxed text-muted-foreground'
// Italiana remains the display face for large headings; smaller titles use DM Sans for legibility.
const smallHeadingClass = 'font-sans text-xl font-semibold leading-snug tracking-tight md:text-2xl'

/** The selector carries the city, and the booth when its card is the source. */
function PricingLink({ city, product, location }: { city: { slug: string; name: string }; product?: Product; location: string }) {
  return <Link href={pricingPath({ city: city.slug, booth: product?.slug })} className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-olive-deep underline decoration-olive-deep/50 underline-offset-4 hover:decoration-current" data-track="pricing_click" data-track-location={location} data-track-city={city.slug} data-track-booth={product?.slug} data-track-intent="rent">Check pricing options {product && <span className="sr-only">for {product.name}</span>}<ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" /></Link>
}

/** Delhi-only composition; the dynamic route still owns static generation, metadata and JSON-LD. */
export function DelhiLanding({ city }: { city: City }) {
  const cityRef = { slug: city.slug, name: city.name }
  const flagship = delhiPage.flagship.map((item) => ({ ...item, product: getProductOrThrow(item.slug) }))
  const otherProducts = products.filter((product) => !flagship.some((item) => item.slug === product.slug))
  const noteFor = (product: Product) => city.productNotes.find((item) => item.slug === product.slug)?.note ?? product.summary
  const genuinePhotos = delhiPage.gallery.filter((image) => image.kind === 'photo')
  const nearby = city.nearby.flatMap((slug) => {
    const match = cities.find((item) => item.slug === slug)
    return match ? [match] : []
  })
  const email = getContactEmail()
  const tel = getTelUrl()

  return (
    <>
      {/* 01. Hero: an experience, not a landmark. The only priority image on this page. */}
      <section aria-labelledby="delhi-heading" className="border-b border-border">
        <div className={`${pageWidth} grid gap-8 py-8 md:gap-12 md:py-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:py-14`}>
          <div className="flex min-w-0 flex-col gap-6 lg:py-8 lg:pr-5">
            <Breadcrumbs items={crumbs.city(city)} />
            <p className="eyebrow">Experiential photo booths · Delhi</p>
            <h1 id="delhi-heading" className="font-serif text-5xl leading-[1.02] text-balance sm:text-6xl xl:text-7xl">
              Photo Booth Rental <span className="text-olive-deep">in Delhi</span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{city.tagline}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <EnquiryLink intent="rent" city={cityRef} location="city-hero:delhi">Get quote on WhatsApp</EnquiryLink>
              <CtaLink href="#booths" variant="outline" track={{ event: 'explore_booths_click', location: 'city-hero:delhi', city: 'delhi' }}>Explore experiences <ArrowDown aria-hidden="true" className="size-4" /></CtaLink>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2"><MapPin className="size-4 text-olive-deep" aria-hidden="true" /> Based in Delhi NCR</span>
              <span className="inline-flex items-center gap-2"><CalendarDays className="size-4 text-olive-deep" aria-hidden="true" /> Availability confirmed by enquiry</span>
            </div>
          </div>
          <MediaFrame image={city.image} label="Indian Booths event experience" sizes="(min-width: 1280px) 590px, (min-width: 1024px) 46vw, 100vw" priority showTag className="aspect-[5/4] rounded-tl-[4rem] rounded-br-2xl sm:aspect-[4/3] lg:aspect-auto lg:self-stretch lg:min-h-[34rem] lg:rounded-tl-[8rem]" />
        </div>
      </section>

      {/* 02. Event-led navigation (no extra images or JS). */}
      <section aria-labelledby="delhi-event-heading" className="bg-card">
        <div className={`${pageWidth} py-10 md:py-14`}>
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 id="delhi-event-heading" className="font-serif text-3xl text-balance md:text-4xl">What are you planning?</h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">Start with your occasion. Discover an experience that suits the people, space and creative brief.</p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {delhiPage.eventChoices.map((event) => (
              <Link key={event.href} href={event.href} className="group flex min-h-28 flex-col justify-between gap-4 rounded-lg border border-border bg-background p-5 transition-colors hover:border-olive-deep">
                <div className="flex items-center justify-between gap-3">
                  <h3 className={smallHeadingClass}>{event.title}</h3>
                  <ArrowUpRight className="size-4 shrink-0 text-olive-deep transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{event.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Flagship experiences; retain all nine product routes and direct enquiries. */}
      <section id="booths" aria-labelledby="delhi-booths-heading" className="scroll-mt-28 bg-secondary/60">
        <div className={`${pageWidth} ${sectionSpace}`}>
          <div className="mb-10 grid gap-4 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-12">
            <div className="flex flex-col gap-4">
              <p className="eyebrow">The experience collection</p>
              <h2 id="delhi-booths-heading" className={headingClass}>Explore our photo booth experiences in Delhi</h2>
            </div>
            <p className={bodyClass}>Choose the look, interaction and keepsake that fit your event. All nine established formats are open for rental and equipment enquiries, subject to configuration and availability.</p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:gap-7">
            {flagship.map(({ product, fit }) => (
              <li key={product.slug}>
                <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card">
                  <Link href={productPath(product.slug)} className="group block overflow-hidden" aria-label={`Explore ${product.name}`} data-track="product_card_click" data-track-location="delhi-flagship" data-track-city="delhi" data-track-booth={product.slug}>
                    {product.image ? (
                      <MediaFrame image={product.image} sizes="(min-width: 1280px) 590px, (min-width: 640px) 46vw, 100vw" showTag className="aspect-[5/3] rounded-tr-[3rem]" imgClassName="transition-transform duration-500 group-hover:scale-[1.025]" />
                    ) : (
                      <div className="flex aspect-[5/3] flex-col items-center justify-center gap-3 rounded-tr-[3rem] bg-olive-soft p-6 text-center">
                        <span className="font-serif text-3xl md:text-4xl">{product.name}</span>
                        <span className="text-xs font-medium text-olive-deep">Photography coming soon</span>
                      </div>
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-5 md:p-7">
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-olive-deep">{product.kicker}</p>
                    <h3 className="font-serif text-3xl md:text-4xl"><Link href={productPath(product.slug)} className="hover:text-olive-deep" data-track="product_card_click" data-track-location="delhi-flagship" data-track-city="delhi" data-track-booth={product.slug}>{product.name}</Link></h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{noteFor(product)}</p>
                    <p className="text-xs font-medium leading-relaxed text-olive-deep">{fit}</p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-3">
                      <EnquiryLink intent="rent" city={cityRef} product={product} location={`city-list:delhi:${product.slug}`} size="sm" arrow={false} className="min-h-11">Get WhatsApp quote <span className="sr-only">for {product.name}</span></EnquiryLink>
                      <PricingLink city={cityRef} product={product} location="delhi-flagship" />
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-5">
            <h3 className="font-serif text-3xl md:text-4xl">More ways to engage your guests</h3>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {otherProducts.map((product) => (
                <li key={product.slug} className="flex flex-col gap-3 rounded-lg border border-border bg-background p-5">
                  <Link href={productPath(product.slug)} className="group flex items-start justify-between gap-3" data-track="product_card_click" data-track-location="delhi-collection" data-track-city="delhi" data-track-booth={product.slug}>
                    <h4 className={smallHeadingClass}>{product.name}</h4>
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-olive-deep" />
                  </Link>
                  <p className="text-sm leading-relaxed text-muted-foreground">{noteFor(product)}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-2">
                    <EnquiryLink intent="rent" city={cityRef} product={product} location={`city-list:delhi:${product.slug}`} size="sm" arrow={false} className="min-h-11">Get WhatsApp quote <span className="sr-only">for {product.name}</span></EnquiryLink>
                    <PricingLink city={cityRef} product={product} location="delhi-collection" />
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <TextLink href="/products">Compare all photo booths</TextLink>
              <TextLink href="/blog/types-of-photo-booths">Guide to photo booth formats</TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Corporate and brand work leads the commercial story. */}
      <section id="corporate" aria-labelledby="delhi-corporate-heading" className="scroll-mt-28 bg-foreground text-background">
        <div className={`${pageWidth} ${sectionSpace} grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14`}>
          <div className="flex flex-col gap-6">
            <p className="eyebrow on-dark">For brands & businesses</p>
            <h2 id="delhi-corporate-heading" className={headingClass}>{city.corporate.heading}</h2>
            <p className="text-base leading-relaxed text-background/80">{city.corporate.text}</p>
            <div id="brand-activations" className="scroll-mt-28 border-t border-background/25">
              {delhiPage.corporateUses.map((item) => (
                <article key={item.title} className="border-b border-background/25 py-4">
                  <h3 className={smallHeadingClass}>{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-background/75">{item.text}</p>
                </article>
              ))}
            </div>
            <p className="text-sm leading-relaxed text-background/80">Share your brand guidelines, audience, output requirements and activation goals. Custom artwork, digital or print options and guest workflow can be agreed to fit the project.</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <EnquiryLink intent="rent" city={cityRef} eventType="Corporate event" context="Event type: Corporate event or brand activation" location="city-corporate:delhi" variant="light">Get corporate quote on WhatsApp</EnquiryLink>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link className="underline underline-offset-4" href="/rent#corporate-events">Corporate rental guide</Link>
              <Link className="underline underline-offset-4" href="/rent#brand-activations">Brand activation guide</Link>
              <Link className="underline underline-offset-4" href="/blog/how-to-choose-a-photo-booth-for-corporate-events">Corporate event planning guide</Link>
            </div>
          </div>
          <MediaFrame image={delhiPage.corporateImage} sizes="(min-width: 1280px) 590px, (min-width: 1024px) 45vw, 100vw" showTag className="aspect-[5/4] rounded-tr-[5rem] rounded-bl-2xl lg:aspect-[4/5]" />
        </div>
      </section>

      {/* 05. Wedding and private event decision guide. */}
      <section id="weddings" aria-labelledby="delhi-weddings-heading" className="scroll-mt-28">
        <div className={`${pageWidth} ${sectionSpace} grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14`}>
          <MediaFrame image={delhiPage.weddingImage} sizes="(min-width: 1280px) 590px, (min-width: 1024px) 45vw, 100vw" showTag className="order-2 aspect-[4/3] rounded-tl-[5rem] rounded-br-2xl lg:order-1 lg:aspect-[4/5]" />
          <div className="order-1 flex flex-col gap-6 lg:order-2">
            <p className="eyebrow">For weddings & celebrations</p>
            <h2 id="delhi-weddings-heading" className={headingClass}>{city.weddings.heading}</h2>
            <p className={bodyClass}>{city.weddings.text}</p>
            <dl className="divide-y divide-border border-y border-border">
              {delhiPage.weddingFits.map((item) => (
                <div key={item.event} className="grid gap-1 py-3 text-sm sm:grid-cols-[9rem_1fr] sm:gap-3">
                  <dt className="font-medium text-foreground">{item.event}</dt>
                  <dd className="flex flex-wrap gap-x-3 gap-y-1">
                    {item.products.map((slug) => {
                      const product = getProductOrThrow(slug)
                      return <Link key={slug} href={productPath(slug)} className="text-olive-deep underline underline-offset-4">{product.name}</Link>
                    })}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap items-center gap-5">
              <EnquiryLink intent="rent" city={cityRef} eventType="Wedding or reception" context="Event type: Wedding or private celebration" location="city-weddings:delhi">Get wedding quote on WhatsApp</EnquiryLink>
              <TextLink href="/rent#weddings">Wedding rental guide</TextLink>
            </div>
            <Link href="/blog/best-photo-booth-ideas-for-luxury-weddings" className="self-start text-sm text-olive-deep underline underline-offset-4">Ideas for luxury wedding photo booths</Link>
          </div>
        </div>
      </section>

      {/* 06. Genuine installation gallery – intentionally omitted until real photography is available. */}
      {genuinePhotos.length > 0 && (
        <section aria-labelledby="delhi-gallery-heading" className="bg-card">
          <div className={`${pageWidth} ${sectionSpace}`}>
            <h2 id="delhi-gallery-heading" className={headingClass}>Experiences, installations & details</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {genuinePhotos.map((image) => <li key={image.src}><MediaFrame image={image} sizes="(min-width: 1280px) 390px, (min-width: 1024px) 30vw, (min-width: 640px) 48vw, 100vw" className="aspect-[4/5] rounded-lg" /></li>)}
            </ul>
          </div>
        </section>
      )}

      {/* 07. Differentiation grounded in what can be discussed and confirmed. */}
      <section aria-labelledby="delhi-difference-heading" className="bg-olive-soft">
        <div className={`${pageWidth} ${sectionSpace}`}>
          <div className="grid gap-6 lg:grid-cols-[1fr_1.45fr] lg:gap-14">
            <div className="flex flex-col gap-4">
              <p className="eyebrow">Our approach</p>
              <h2 id="delhi-difference-heading" className={headingClass}>Designed around your event</h2>
              <p className="max-w-md text-base leading-relaxed text-foreground/80">{city.intro[0]}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {delhiPage.principles.map((item) => (
                <article key={item.title} className="flex flex-col gap-3 rounded-lg border border-foreground/15 bg-background/70 p-6">
                  <h3 className={smallHeadingClass}>{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
          <p className="mt-7 max-w-3xl text-sm leading-relaxed text-foreground/80">{city.intro[1]}</p>
        </div>
      </section>

      {/* 08. Answer commercial questions without a fabricated price or package. */}
      <section id="pricing" aria-labelledby="delhi-pricing-heading" className="scroll-mt-28">
        <div className={`${pageWidth} ${sectionSpace} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
          <div className="flex flex-col gap-5 lg:col-span-5">
            <p className="eyebrow">Renting & quotations</p>
            <h2 id="delhi-pricing-heading" className={headingClass}>How much does a photo booth rental cost in Delhi?</h2>
            <p className={bodyClass}>We prepare a tailored quote for your event. The total depends on the format, operating hours, agreed deliverables and logistics. Tell us what you are planning rather than choosing a package that may not fit.</p>
            <EnquiryLink intent="rent" city={cityRef} location="city-pricing:delhi" className="self-start">Get quote on WhatsApp</EnquiryLink>
            <PricingLink city={cityRef} location="city-pricing:delhi" />
            <TextLink href="/blog/photo-booth-rental-cost-in-india">Read the rental cost guide</TextLink>
          </div>
          <div className="lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-2">
              {delhiPage.quoteFactors.map((item) => (
                <article key={item.title} className="rounded-lg border border-border bg-card p-6">
                  <h3 className={smallHeadingClass}>{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </article>
              ))}
            </div>
            <div className="mt-5 rounded-lg bg-secondary p-5">
              <h3 className="font-medium">What your quote should confirm</h3>
              <ul className="mt-3 grid gap-x-5 gap-y-3 sm:grid-cols-2">
                {['Format and configuration', 'Event hours and staffing', 'Artwork, print and digital options', 'Transport, setup and breakdown'].map((item) => <li key={item} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-olive-deep" aria-hidden="true" />{item}</li>)}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Inclusions vary by configuration; they are not guaranteed until agreed in your quote.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 09. Local coverage and genuinely useful venue planning information. */}
      <section id="delhi-venues" aria-labelledby="delhi-local-heading" className="scroll-mt-28 bg-card">
        <div className={`${pageWidth} ${sectionSpace}`}>
          <div className="grid gap-5 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-14">
            <div className="flex flex-col gap-4">
              <p className="eyebrow">Local planning</p>
              <h2 id="delhi-local-heading" className={headingClass}>Photo booth services across Delhi</h2>
            </div>
            <p className={bodyClass}>From hotel ballrooms and conference spaces to banquet halls and farmhouse lawns, every venue has different setup requirements. Share the exact location and event date to confirm availability, access and logistics.</p>
          </div>
          <div className="mt-9 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h3 className="font-serif text-3xl">Areas and event settings</h3>
              <dl className="mt-5 divide-y divide-border border-y border-border">
                {delhiPage.areas.map((area) => (
                  <div key={area.name} className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:gap-4">
                    <dt className="text-sm font-medium">{area.name}</dt>
                    <dd className="text-sm leading-relaxed text-muted-foreground">{area.context}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Planning an event elsewhere in Delhi NCR? Share the venue details so we can confirm coverage and logistics.</p>
              <div className="mt-5 flex flex-wrap gap-2" aria-label="Nearby service locations">
                {nearby.map((place) => <Link key={place.slug} href={cityPath(place.slug)} className="inline-flex min-h-11 items-center rounded-full border border-border bg-background px-4 text-sm transition-colors hover:border-olive-deep">Photo booths in {place.name}</Link>)}
                <Link href="/locations" className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-sm text-olive-deep hover:border-olive-deep">All locations</Link>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="font-serif text-3xl">Before you book a venue setup</h3>
              {city.localContext.map((item) => (
                <article key={item.title} className="border-b border-border pb-4">
                  <h4 className={smallHeadingClass}>{item.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </article>
              ))}
              <p className="rounded-lg bg-olive-soft p-5 text-sm leading-relaxed">{city.bookingNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Dedicated purchase path; subordinate to rental intent. */}
      <section aria-labelledby="delhi-purchase-heading" className="border-y border-border">
        <div className={`${pageWidth} ${sectionSpace} grid items-center gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
          <MediaFrame image={delhiPage.purchaseImage} sizes="(min-width: 1280px) 480px, (min-width: 1024px) 38vw, 100vw" showTag className="aspect-[4/3] rounded-tr-[4rem] rounded-bl-2xl" />
          <div className="flex flex-col gap-5">
            <p className="eyebrow">For entrepreneurs & event businesses</p>
            <h2 id="delhi-purchase-heading" className={headingClass}>Own your next photo booth experience</h2>
            <p className={bodyClass}>Looking to buy photo booth equipment in Delhi? Explore our proposed configurations and optional upgrades for photographers, event companies, venues and entrepreneurs. Specifications and pricing are confirmed during purchase enquiry.</p>
            <div className="flex flex-wrap items-center gap-5">
              <CtaLink href="/purchase" variant="purchase" track={{ event: 'explore_purchase_click', location: 'city-buy:delhi', city: 'delhi', intent: 'purchase' }}>Explore purchase options</CtaLink>
              <EnquiryLink as="text" intent="purchase" city={cityRef} location="city-buy:delhi">Request purchase information</EnquiryLink>
            </div>
            <TextLink href="/blog/how-to-start-a-photo-booth-business-in-india">Guide to starting a photo booth business</TextLink>
          </div>
        </div>
      </section>

      {/* 11. Shared native FAQ, with Delhi-specific copy. */}
      <Faq items={city.faqs} title="Frequently asked questions about photo booth rentals in Delhi" tone="band" />

      {/* 12. Direct conversion without an enquiry form. Keep the existing anchor for old links. */}
      <section id="delhi-enquiry" aria-labelledby="delhi-quote-heading" className="scroll-mt-28 bg-foreground text-background">
        <div className={`${pageWidth} ${sectionSpace} grid items-center gap-8 md:gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-16`}>
          <div className="flex max-w-2xl flex-col gap-5">
            <h2 id="delhi-quote-heading" className={headingClass}>Let’s create your next experience.</h2>
            <p className="text-base leading-relaxed text-background/80">Have a booth in mind or planning an event in Delhi? Tell us your requirements on WhatsApp and we’ll confirm availability and a personalised quote.</p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <EnquiryLink intent="rent" city={cityRef} variant="light" location="city-final:delhi" className="w-full sm:w-auto">Get quote on WhatsApp</EnquiryLink>
            <CtaLink href={pricingPath({ city: cityRef.slug })} variant="outline-light" track={{ event: 'pricing_click', location: 'city-final:delhi', city: cityRef.slug, intent: 'rent' }} className="w-full sm:w-auto">Check pricing options</CtaLink>
            <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-background/85">
              {tel && <a href={tel} className="inline-flex min-h-10 items-center underline underline-offset-4" data-track="phone_click" data-track-location="city-final:delhi" data-track-city="delhi">Call us</a>}
              {email && <a href={`mailto:${email}`} className="inline-flex min-h-10 items-center break-all underline underline-offset-4" data-track="email_click" data-track-location="city-final:delhi" data-track-city="delhi">{email}</a>}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
