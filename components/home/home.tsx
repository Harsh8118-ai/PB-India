import Link from 'next/link'
import { ArrowDown, ArrowUpRight, Check, MapPin, MessageCircle } from 'lucide-react'
import { HomeCatalogue } from './home-catalogue'
import { CtaLink } from '@/components/site/cta'
import { EnquiryLink } from '@/components/site/enquiry-link'
import { Faq } from '@/components/site/faq'
import { MediaFrame } from '@/components/site/media-frame'
import { HomeMobileActions } from '@/components/site/city-mobile-actions'
import { cities, cityPath } from '@/data/cities'
import { homeFaqs } from '@/data/faqs'
import { images } from '@/data/images'
import { getProduct, productPath } from '@/data/products'
import { pricingPath } from '@/lib/pricing'
import { getWhatsAppNumber } from '@/lib/site-config'
import type { ProductSlug, SiteImage } from '@/types/product'

const pageWidth = 'mx-auto max-w-7xl px-4 sm:px-5 md:px-8'
const sectionSpace = 'py-10 md:py-16 lg:py-24'
const headingClass = 'font-serif text-[clamp(1.875rem,8vw,2.375rem)] leading-[1.12] text-balance md:text-5xl lg:text-6xl'
const titleClass = 'font-sans text-lg font-semibold leading-snug tracking-tight md:text-xl'
const bodyClass = 'text-base leading-relaxed text-muted-foreground'
const buttonClass = 'min-h-12 gap-2 rounded-lg px-3 text-sm font-semibold normal-case leading-tight tracking-normal sm:px-5'
const textLinkClass = 'inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-olive-deep underline decoration-olive-deep/50 underline-offset-4 hover:decoration-current'

// Lead with the home market; other service cities are included automatically.
const primaryCities = ['delhi', 'noida', 'gurugram', 'ghaziabad', 'faridabad', 'jaipur', 'udaipur', 'mumbai', 'pune']
const occasions = [
  { title: 'Corporate events', text: 'Conferences, galas and employee engagement.', href: '#corporate' },
  { title: 'Brand activations', text: 'Product launches, exhibitions and campaign experiences.', href: '#brand-activations' },
  { title: 'Luxury weddings', text: 'Receptions, sangeet, engagements and keepsakes.', href: '#weddings' },
  { title: 'Private celebrations', text: 'Birthdays, anniversaries and family occasions.', href: '/rent#private-celebrations' },
]
const corporateUses = [
  { title: 'Product launches & exhibitions', text: 'Attract attention with an interactive installation that suits your campaign, exhibition footprint and visitor flow.' },
  { title: 'Corporate events & galas', text: 'Give guests a reason to participate, connect and take away portraits or shareable content.' },
  { title: 'Campaign branding', text: 'Discuss approved logos, artwork, colours, output and guest workflow. Agency and white-label requirements can be agreed in the brief.' },
]
const weddingFits: { event: string; products: ProductSlug[] }[] = [
  { event: 'Reception', products: ['magazine-photo-booth', 'mirror-photo-booth'] },
  { event: 'Engagement & mehendi', products: ['vintage-photo-booth', 'instant-photo-booth'] },
  { event: 'Sangeet', products: ['360-photo-booth'] },
  { event: 'Private celebrations', products: ['strip-photo-booth', 'magnet-photo-booth'] },
]
const principles = [
  { title: 'A bespoke creative brief', text: 'Choose the look, output and custom artwork around your event or brand, rather than treating the booth as basic equipment.' },
  { title: 'Considered presentation', text: 'Compare booth formats, photographic style and footprint so the installation suits its setting.' },
  { title: 'Professional event planning', text: 'Agree setup access, staffing, operating hours, venue requirements and deliverables before confirming.' },
  { title: 'Clear rental & purchase options', text: 'Review the proposed configurations for your event or business, with inclusions and optional upgrades confirmed in your quote.' },
]
// Add only approved photos of real installations here when the portfolio arrives.
// Do not present illustrative concepts as evidence of completed client events.
const portfolio: SiteImage[] = []

function PricingLink({ location, children = 'Check pricing' }: { location: string; children?: React.ReactNode }) {
  return (
    <Link
      href={pricingPath()}
      prefetch={false}
      className={textLinkClass}
      data-track="pricing_click"
      data-track-location={location}
      data-track-intent="rent"
    >
      {children}<ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
    </Link>
  )
}

export function Home() {
  const whatsapp = Boolean(getWhatsAppNumber())
  const quoteLabel = whatsapp ? 'WhatsApp quote' : 'Get a quote'
  const mainCities = primaryCities.flatMap((slug) => {
    const city = cities.find((item) => item.slug === slug)
    return city ? [city] : []
  })
  const otherCities = cities.filter((city) => !primaryCities.includes(city.slug))
  const photos = portfolio.filter((image) => image.kind === 'photo')

  return (
    <>
      {/* Hero: one priority image, sized even before it loads. */}
      <section aria-labelledby="home-heading" className="border-b border-border">
        <div className={`${pageWidth} grid gap-5 py-5 md:gap-8 md:py-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-x-12 lg:gap-y-4 lg:py-14`}>
          <div className="flex min-w-0 flex-col gap-3.5 md:gap-6 lg:col-start-1 lg:row-start-1 lg:py-8 lg:pr-4">
            <p className="eyebrow">Indian Booths · Experiential studio</p>
            <h1 id="home-heading" className="font-serif text-[clamp(2.125rem,9vw,2.75rem)] leading-[1.06] text-balance sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
              Premium Photo Booth Rentals &amp; <span className="text-olive-deep">Brand Experiences</span> Across India
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Discover bespoke photo and video booth experiences for corporate events, brand activations, luxury weddings and celebrations. Rent for your event or explore equipment for your business.
            </p>
            <div className="grid gap-2 min-[375px]:grid-cols-2 sm:flex sm:flex-wrap">
              <EnquiryLink intent="rent" location="home-hero" arrow={false} className={buttonClass}>
                <MessageCircle className="size-4 shrink-0" aria-hidden="true" /> {quoteLabel}
              </EnquiryLink>
              <CtaLink href="#booths" variant="outline" arrow={false} className={buttonClass} track={{ event: 'explore_booths_click', location: 'home-hero' }}>
                Explore booths <ArrowDown className="size-4 shrink-0" aria-hidden="true" />
              </CtaLink>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <PricingLink location="home-hero" />
              <Link href="/rent" className={textLinkClass}>Rental guide</Link>
            </div>
          </div>
          <MediaFrame
            image={images.hero}
            sizes="(min-width: 1280px) 590px, (min-width: 1024px) 46vw, calc(100vw - 32px)"
            priority
            showTag
            className="aspect-[5/4] rounded-tl-[3rem] rounded-br-xl sm:aspect-[4/3] lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:aspect-auto lg:min-h-[34rem] lg:self-stretch lg:rounded-tl-[8rem]"
          />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3 text-xs text-muted-foreground lg:col-start-1 lg:row-start-2">
            <span className="inline-flex items-center gap-2"><MapPin className="size-4 shrink-0 text-olive-deep" aria-hidden="true" /> Based in Delhi NCR</span>
            <span className="inline-flex items-center gap-2"><Check className="size-4 shrink-0 text-olive-deep" aria-hidden="true" /> Customisation by creative brief</span>
            <Link href="/about" className="inline-flex min-h-11 items-center font-medium text-olive-deep underline underline-offset-4">About Indian Booths</Link>
          </div>
        </div>
      </section>

      {/* Event-led navigation. Keep the existing #rent anchor and rental routes. */}
      <section id="rent" aria-labelledby="home-occasions" className="bg-card">
        <div className={`${pageWidth} py-6 md:py-12`}>
          <div className="mb-4 flex flex-col gap-2 md:mb-6 md:flex-row md:items-end md:justify-between">
            <h2 id="home-occasions" className="font-serif text-3xl text-balance md:text-4xl">What are you planning?</h2>
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">Start with your occasion and discover the right experience for your guests.</p>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 md:gap-3">
            {occasions.map((occasion) => (
              <li key={occasion.href}>
                <Link href={occasion.href} className="group flex h-full min-h-14 items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:border-olive-deep md:px-5 md:py-4" data-track="event_choice_click" data-track-location="home-occasions" data-track-event-type={occasion.title}>
                  <div className="flex min-w-0 flex-col gap-1">
                    <h3 className={titleClass}>{occasion.title}</h3>
                    <p className="text-sm leading-snug text-muted-foreground">{occasion.text}</p>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-olive-deep" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="booths" aria-labelledby="home-booths" className="bg-secondary/60">
        <div className={`${pageWidth} ${sectionSpace}`}>
          <div className="mb-6 grid gap-3 md:mb-10 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-12">
            <div className="flex flex-col gap-3">
              <p className="eyebrow">The experience collection</p>
              <h2 id="home-booths" className={headingClass}>Explore our photo booth experiences</h2>
            </div>
            <p className={bodyClass}>Compare formats for editorial portraits, interactive brand experiences and printed keepsakes. Each format is open for rental and equipment enquiries, subject to configuration and availability.</p>
          </div>
          <HomeCatalogue />
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
            <Link href="/products" className={textLinkClass}>Compare all photo booths</Link>
            <Link href="/blog/types-of-photo-booths" className={textLinkClass}>Guide to photo booth formats</Link>
          </div>
        </div>
      </section>

      <section id="corporate" aria-labelledby="home-corporate" className="bg-foreground text-background">
        <div className={`${pageWidth} ${sectionSpace} grid gap-5 lg:grid-cols-2 lg:items-start lg:gap-x-14 lg:gap-y-5`}>
          <div className="flex min-w-0 flex-col gap-3 lg:col-start-1 lg:row-start-1 lg:gap-5">
            <p className="eyebrow on-dark">For brands &amp; businesses</p>
            <h2 id="home-corporate" className={headingClass}>Corporate photo booths &amp; brand activations</h2>
            <p className="max-w-xl text-base leading-relaxed text-background/80">Create interactive photo and video experiences for product launches, exhibitions, conferences, galas and employee events. Let the format reflect your brand and the way your audience engages.</p>
          </div>
          <MediaFrame image={images.galleryCorporate} sizes="(min-width: 1280px) 570px, (min-width: 1024px) 45vw, calc(100vw - 32px)" showTag className="aspect-[4/3] rounded-tr-[3rem] rounded-bl-xl lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:aspect-[4/5] lg:rounded-tr-[6rem]" />
          <div className="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-2">
            <div id="brand-activations" className="divide-y divide-background/25 border-y border-background/25">
              {corporateUses.map((item) => (
                <article key={item.title} className="py-3 md:py-4">
                  <h3 className={titleClass}>{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-background/75">{item.text}</p>
                </article>
              ))}
            </div>
            <EnquiryLink intent="rent" eventType="Corporate event or brand activation" context="Event type: Corporate event or brand activation" variant="light" location="home-corporate" arrow={false} className={`${buttonClass} w-full sm:w-fit`}>
              <MessageCircle className="size-4 shrink-0" aria-hidden="true" /> {whatsapp ? 'Get corporate quote on WhatsApp' : 'Get corporate quote'}
            </EnquiryLink>
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              <Link className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4" href="/rent#corporate-events">Corporate rental guide</Link>
              <Link className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4" href="/rent#brand-activations">Brand activation guide</Link>
              <Link className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4" href="/blog/how-to-choose-a-photo-booth-for-corporate-events">Corporate planning guide</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="weddings" aria-labelledby="home-weddings">
        <div className={`${pageWidth} ${sectionSpace} grid gap-5 lg:grid-cols-2 lg:items-start lg:gap-x-14 lg:gap-y-5`}>
          <div className="flex min-w-0 flex-col gap-3 lg:col-start-2 lg:row-start-1 lg:gap-5">
            <p className="eyebrow">For weddings &amp; celebrations</p>
            <h2 id="home-weddings" className={headingClass}>Luxury wedding photo booth experiences</h2>
            <p className={bodyClass}>From intimate engagements to destination wedding receptions, choose an experience that complements your decor, function and guests. Discuss custom templates, printed keepsakes and photographic style with your event planner.</p>
          </div>
          <MediaFrame image={images.galleryWedding} sizes="(min-width: 1280px) 570px, (min-width: 1024px) 45vw, calc(100vw - 32px)" showTag className="aspect-[4/3] rounded-tl-[3rem] rounded-br-xl lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:aspect-[4/5] lg:rounded-tl-[6rem]" />
          <div className="flex min-w-0 flex-col gap-4 lg:col-start-2 lg:row-start-2">
            <dl className="divide-y divide-border border-y border-border">
              {weddingFits.map(({ event, products: slugs }) => (
                <div key={event} className="grid gap-1 py-3 text-sm sm:grid-cols-[9rem_1fr] sm:gap-3">
                  <dt className="font-semibold">{event}</dt>
                  <dd className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    {slugs.map((slug) => {
                      const product = getProduct(slug)
                      return product ? <Link key={slug} href={productPath(product.slug)} className={textLinkClass}>{product.name}</Link> : null
                    })}
                  </dd>
                </div>
              ))}
            </dl>
            <EnquiryLink intent="rent" eventType="Wedding or private celebration" context="Event type: Wedding or private celebration" location="home-weddings" arrow={false} className={`${buttonClass} w-full sm:w-fit`}>
              <MessageCircle className="size-4 shrink-0" aria-hidden="true" /> {whatsapp ? 'Get wedding quote on WhatsApp' : 'Get wedding quote'}
            </EnquiryLink>
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              <Link href="/rent#weddings" className={textLinkClass}>Wedding rental guide</Link>
              <Link href="/blog/best-photo-booth-ideas-for-luxury-weddings" className={textLinkClass}>Luxury wedding booth ideas</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" aria-labelledby="home-pricing" className="border-y border-border bg-card">
        <div className={`${pageWidth} ${sectionSpace} grid gap-5 lg:grid-cols-[1.1fr_.9fr] lg:items-start lg:gap-14`}>
          <div className="flex flex-col gap-3">
            <h2 id="home-pricing" className={headingClass}>Photo booth rental pricing</h2>
            <p className={bodyClass}>Choose your booth format and event city to request a personalised quote. Pricing depends on duration, setup, branding, prints or digital outputs, staffing and logistics. Online rates are not published yet.</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <CtaLink href={pricingPath()} prefetch={false} arrow={false} className={buttonClass} track={{ event: 'pricing_click', location: 'home-pricing', intent: 'rent' }}>Choose booth &amp; city <ArrowUpRight className="size-4" aria-hidden="true" /></CtaLink>
              <Link href="/blog/photo-booth-rental-cost-in-india" className={textLinkClass}>Read the rental cost guide</Link>
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-lg border border-border bg-background p-4 md:p-6">
            <h3 className={titleClass}>What to confirm in your quote</h3>
            <ul className="grid gap-2">
              {['Booth format and event duration', 'Artwork, printing and digital delivery', 'Venue access, transport and setup', 'Staffing and agreed inclusions'].map((item) => <li key={item} className="flex items-start gap-2 text-sm leading-relaxed"><Check className="mt-0.5 size-4 shrink-0 text-olive-deep" aria-hidden="true" /> {item}</li>)}
            </ul>
            <p className="text-xs leading-relaxed text-muted-foreground">Inclusions depend on the configuration confirmed for your event.</p>
          </div>
        </div>
      </section>

      {photos.length > 0 && (
        <section aria-labelledby="home-portfolio" className="bg-card">
          <div className={`${pageWidth} ${sectionSpace}`}>
            <h2 id="home-portfolio" className={headingClass}>Experiences, installations &amp; details</h2>
            <ul className="mt-6 grid grid-cols-1 gap-3 min-[375px]:grid-cols-2 lg:grid-cols-3 md:gap-5">
              {photos.map((image) => <li key={image.src}><MediaFrame image={image} sizes="(min-width: 1280px) 390px, (min-width: 1024px) 30vw, (min-width: 375px) calc(50vw - 22px), calc(100vw - 32px)" className="aspect-[4/5] rounded-lg" /></li>)}
            </ul>
          </div>
        </section>
      )}

      <section id="locations" aria-labelledby="home-locations">
        <div className={`${pageWidth} ${sectionSpace}`}>
          <div className="mb-6 grid gap-3 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-12">
            <div className="flex flex-col gap-3">
              <p className="eyebrow">Across India</p>
              <h2 id="home-locations" className={headingClass}>Explore photo booth rentals by city</h2>
            </div>
            <p className={bodyClass}>Based in Delhi NCR, we take enquiries across our listed service locations and destination event markets. Availability and travel arrangements are confirmed for your event date and venue.</p>
          </div>
          <ul className="grid grid-cols-1 gap-2 min-[375px]:grid-cols-2 lg:grid-cols-3 md:gap-3">
            {mainCities.map((city) => (
              <li key={city.slug} className="min-w-0">
                <Link href={cityPath(city.slug)} prefetch={false} className="group flex h-full min-h-14 items-center justify-between gap-2 rounded-lg border border-border bg-card p-3 transition-colors hover:border-olive-deep md:p-5" data-track="city_card_click" data-track-location="home-locations" data-track-city={city.slug}>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="font-sans text-base font-semibold leading-snug md:text-xl">{city.name}</span>
                    <span className="text-xs leading-relaxed text-muted-foreground md:text-sm">{city.blurb}</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-olive-deep" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          {otherCities.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {otherCities.map((city) => <li key={city.slug}><Link href={cityPath(city.slug)} prefetch={false} className="inline-flex min-h-11 items-center rounded-full border border-border px-3 text-sm transition-colors hover:border-olive-deep" data-track="city_card_click" data-track-location="home-locations" data-track-city={city.slug}>{city.name}</Link></li>)}
            </ul>
          )}
          <Link href="/locations" className={`${textLinkClass} mt-3`}>Explore all locations</Link>
        </div>
      </section>

      <section aria-labelledby="home-approach" className="bg-olive-soft">
        <div className={`${pageWidth} ${sectionSpace} grid gap-6 lg:grid-cols-[1fr_1.45fr] lg:gap-14`}>
          <div className="flex flex-col gap-3">
            <p className="eyebrow">The Indian Booths approach</p>
            <h2 id="home-approach" className={headingClass}>Designed around your event</h2>
            <p className="text-base leading-relaxed text-foreground/80">From intimate celebrations to large-scale brand engagement, choose an experience for your audience and setting, with attention to the creative and operational details.</p>
            <Link href="/about" className={textLinkClass}>Meet Indian Booths</Link>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 md:gap-3">
            {principles.map((item) => (
              <article key={item.title} className="flex flex-col gap-2 rounded-lg border border-foreground/15 bg-background/75 p-4 md:p-6">
                <h3 className={titleClass}>{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment remains a separate journey, subordinate to event rental. */}
      <section id="purchase" aria-labelledby="home-purchase" className="border-b border-border">
        <div className={`${pageWidth} py-6 md:py-12`}>
          <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 md:p-7 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <div className="flex max-w-2xl min-w-0 flex-col gap-2">
              <h2 id="home-purchase" className="font-sans text-xl font-semibold leading-snug md:font-serif md:text-3xl md:font-normal">Explore photo booths for sale</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">For photographers, event professionals, venues and entrepreneurs. Compare equipment, proposed configurations and optional upgrades for your business, and discuss the right setup before buying.</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 lg:max-w-sm lg:justify-end">
              <CtaLink href="/purchase" variant="purchase" arrow={false} className={buttonClass} track={{ event: 'explore_purchase_click', location: 'home-purchase', intent: 'purchase' }}>Explore purchase options</CtaLink>
              <EnquiryLink as="text" intent="purchase" location="home-purchase" className="min-h-11 gap-2 border-b-0 pb-0 text-sm font-semibold normal-case tracking-normal underline underline-offset-4">Enquire to buy</EnquiryLink>
              <Link href="/blog/how-to-start-a-photo-booth-business-in-india" className={textLinkClass}>Guide to starting a booth business</Link>
            </div>
          </div>
        </div>
      </section>

      <Faq items={homeFaqs} title="Photo booth questions, answered" tone="band" compact />

      <section aria-labelledby="home-quote" className="bg-foreground text-background">
        <div className={`${pageWidth} ${sectionSpace} grid items-center gap-5 lg:grid-cols-[1.15fr_.85fr] lg:gap-16`}>
          <div className="flex flex-col gap-3">
            <h2 id="home-quote" className={headingClass}>Plan your next experience.</h2>
            <p className="max-w-xl text-base leading-relaxed text-background/80">Share your event date, city and preferred booth. We’ll discuss your requirements, availability and a personalised quote.</p>
          </div>
          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap lg:justify-end">
            <EnquiryLink intent="rent" variant="light" location="home-final" arrow={false} className={buttonClass}><MessageCircle className="size-4 shrink-0" aria-hidden="true" /> {quoteLabel}</EnquiryLink>
            <CtaLink href={pricingPath()} prefetch={false} variant="outline-light" arrow={false} className={buttonClass} track={{ event: 'pricing_click', location: 'home-final', intent: 'rent' }}>Check pricing</CtaLink>
          </div>
        </div>
      </section>
      <HomeMobileActions />
    </>
  )
}
