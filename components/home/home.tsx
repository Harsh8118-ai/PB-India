import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ArrowBadge, CtaLink, TextLink } from '@/components/site/cta'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'
import { IllustrationNote, MediaFrame } from '@/components/site/media-frame'
import { ProductGrid } from '@/components/products/product-grid'
import { cities, cityPath } from '@/data/cities'
import { homeFaqs } from '@/data/faqs'
import { images } from '@/data/images'
import { products } from '@/data/products'

/** Occasion cards in the rental band. */
const occasions = [
  { id: 'weddings', name: 'Weddings', text: 'Portraits with feeling, made for your people.', image: images.galleryWedding },
  { id: 'corporate-events', name: 'Corporate & brands', text: 'On-brand experiences that invite participation.', image: images.galleryCorporate },
  { id: 'private-celebrations', name: 'Parties', text: 'High-energy formats for milestone moments.', image: images.galleryGarden },
]

const purchasePoints = ['Find the right format for your market', 'Compare standard and optional configuration', 'Build a business with lasting appeal']

/** Cities shown in the bordered grid; the rest are listed as links below it. */
const featuredCities = ['delhi', 'mumbai', 'bengaluru', 'jaipur', 'pune', 'hyderabad']

const reasons = [
  { title: 'Multiple booth experiences', text: 'Nine distinct formats to explore, each with its own character.' },
  { title: 'Rental and purchase options', text: 'Rent for a single occasion or explore equipment to own.' },
  { title: 'Event-focused solutions', text: 'Booth experiences shaped around weddings, parties and brands.' },
  { title: 'Locations across India', text: 'Enquiries are open in fifteen major cities.' },
  { title: 'Easy enquiry experience', text: 'A short form and WhatsApp for quick conversations.' },
  { title: 'For individuals and businesses', text: 'Journeys for couples, planners, venues and entrepreneurs.' },
]

/**
 * Homepage.
 *
 * Every section is static Server Component code in this one file. The homepage
 * has no client-only interaction, so it needs no client files. Metadata lives in
 * `app/page.tsx`; content comes from `data/`.
 */
export function Home() {
  const mainCities = cities.filter((c) => featuredCities.includes(c.slug))
  const otherCities = cities.filter((c) => !featuredCities.includes(c.slug))

  return (
    <>
      {/* Hero */}
      <section className="grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-2">
        <div className="flex flex-col justify-center gap-8 px-5 pb-14 pt-14 md:px-8 lg:py-16 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12">
          <p className="eyebrow">India’s photo booth destination</p>
          <h1 className="font-serif text-5xl leading-[1] text-balance sm:text-6xl xl:text-[4.5rem]">
            Discover premium <em className="text-olive">photo booth</em> experiences across India
          </h1>
          <p className="max-w-lg text-base leading-loose text-muted-foreground">
            Explore thoughtful, beautifully made booths for weddings, brand moments and celebrations. Rent one for your event, or discover equipment to own.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/products" track={{ event: 'explore_booths_click', location: 'hero' }}>
              Explore photo booths
            </CtaLink>
            <CtaLink href="/rent" variant="outline" track={{ event: 'explore_rent_click', location: 'hero' }}>
              Rent for an event
            </CtaLink>
          </div>
          <TextLink href="/purchase" track={{ event: 'explore_purchase_click', location: 'hero' }}>
            Explore equipment
          </TextLink>
          <div className="mt-2 flex items-center gap-5 text-olive-deep">
            <span className="font-serif text-3xl">01</span>
            <p className="text-[11px] uppercase leading-relaxed tracking-[0.2em] text-muted-foreground">
              Curated experiences
              <br />
              for remarkable occasions
            </p>
          </div>
        </div>

        <MediaFrame image={images.hero} sizes="(min-width: 1024px) 50vw, 100vw" priority showTag className="min-h-[32rem] rounded-tl-[6rem] lg:min-h-0 lg:rounded-tl-[10rem]">
          <div className="absolute bottom-24 right-6 hidden size-32 sm:flex flex-col items-center justify-center gap-1 rounded-full bg-background/95 text-center lg:bottom-32 lg:right-8">
            <span className="text-[9px] uppercase tracking-[0.24em] text-muted-foreground">Made for</span>
            <span className="font-serif text-xl">the moment</span>
          </div>
        </MediaFrame>
      </section>

      {/* Brand introduction */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-8 lg:grid-cols-12 lg:gap-8 lg:py-28">
        <div className="lg:col-span-3">
          <p className="eyebrow">More than a photograph</p>
        </div>
        <h2 className="font-serif text-4xl leading-[1.12] text-pretty md:text-6xl lg:col-span-6">
          We bring together India’s most exciting photo booth experiences, so you can find the one that feels <em className="text-olive">just right.</em>
        </h2>
        <div className="flex flex-col gap-8 lg:col-span-3 lg:justify-end lg:pl-6">
          <p className="text-xs leading-loose text-muted-foreground">
            From intimate wedding celebrations to large-scale brand activations, compare memorable formats with considered design and clear specifications.
          </p>
          <TextLink href="/about">Meet Indian Booths</TextLink>
        </div>
      </section>

      {/* Booth categories (asymmetric grid) */}
      <section id="booths" className="bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <div className="mb-16 flex flex-col gap-6">
            <p className="eyebrow">Explore the collection</p>
            <h2 className="max-w-3xl font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
              A booth for every kind of <em className="text-olive">celebration</em>
            </h2>
          </div>
          <ProductGrid products={products} />
        </div>
      </section>

      {/* Rental */}
      <section id="rent" className="bg-foreground text-background">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 lg:grid-cols-12 lg:gap-10 lg:py-28">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <p className="eyebrow on-dark">Rent for your event</p>
            <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">The guest experience they’ll keep talking about</h2>
            <p className="max-w-md text-sm leading-loose text-background/75">Choose the occasion and we’ll help match your setting, audience and creative direction to the right booth.</p>
            <CtaLink href="/rent" variant="light" className="self-start" track={{ event: 'explore_rent_click', location: 'home-rent' }}>
              Plan your event
            </CtaLink>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {occasions.map((o, i) => (
              <li key={o.id}>
                <Link href={`/rent#${o.id}`} className="group flex h-full flex-col border border-background/20 transition-colors hover:border-background/50">
                  <MediaFrame image={o.image} sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 100vw" className="aspect-[25/24]" imgClassName="transition-transform duration-700 group-hover:scale-[1.04]" />
                  <div className="flex flex-1 flex-col gap-5 p-6">
                    <span className="text-[10px] tracking-[0.2em] text-background/60">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="font-serif text-3xl">{o.name}</h3>
                    <div className="mt-auto flex items-end justify-between gap-4">
                      <p className="text-xs leading-relaxed text-background/75">{o.text}</p>
                      <ArrowBadge tone="dark" className="size-10 shrink-0 group-hover:bg-background group-hover:text-foreground" />
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Purchase */}
      <section id="purchase" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-12 lg:gap-16 lg:py-0">
        <MediaFrame image={images.purchase} sizes="(min-width: 1024px) 50vw, 100vw" showTag className="aspect-[4/5] rounded-tl-[6rem] lg:col-span-6 lg:aspect-auto lg:min-h-[52rem] lg:rounded-tl-[9rem]" />
        <div className="flex flex-col justify-center gap-8 lg:col-span-6 lg:py-24 lg:pl-8">
          <p className="eyebrow">Own the opportunity</p>
          <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
            Turn good moments into a <em className="text-olive">great business.</em>
          </h2>
          <p className="max-w-lg text-sm leading-loose text-muted-foreground">
            For photographers, event professionals and first-time founders. Explore booths available to purchase and review the proposed configuration for each.
          </p>
          <ol className="flex flex-col border-t border-border">
            {purchasePoints.map((p, i) => (
              <li key={p} className="flex items-center gap-6 border-b border-border py-5 text-sm">
                <span className="text-[11px] text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                {p}
              </li>
            ))}
          </ol>
          <CtaLink href="/purchase" className="mt-2 self-start" track={{ event: 'explore_purchase_click', location: 'home-purchase' }}>
            Explore purchase
          </CtaLink>
        </div>
      </section>

      {/* Gallery layout */}
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <div className="mb-14 flex flex-col gap-6">
            <p className="eyebrow">Moments we design for</p>
            <h2 className="max-w-3xl font-serif text-5xl leading-[1.05] text-balance md:text-7xl">Made for the moments between the moments</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-[1.75fr_1fr_1.25fr] md:grid-rows-[16rem_16rem_auto]">
            <MediaFrame image={images.galleryWedding} sizes="(min-width: 768px) 45vw, 100vw" className="group aspect-[4/3] rounded-bl-[5rem] md:row-span-2 md:aspect-auto" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
            <MediaFrame image={images.galleryGarden} sizes="(min-width: 768px) 25vw, 100vw" className="group aspect-[3/4] md:row-span-2 md:aspect-auto" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
            <MediaFrame image={images.galleryCorporate} sizes="(min-width: 768px) 30vw, 100vw" className="group aspect-[3/2] md:aspect-auto" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
            <MediaFrame image={images.galleryFamily} sizes="(min-width: 768px) 30vw, 100vw" className="group aspect-[3/2] md:aspect-auto" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
            <blockquote className="flex flex-col gap-4 bg-olive-deep px-8 py-10 text-background md:px-10">
              <p className="font-serif text-3xl leading-snug text-pretty">“The best photographs happen when nobody is trying too hard.”</p>
              <footer className="text-[11px] uppercase tracking-[0.22em]">The Indian Booths way</footer>
            </blockquote>
          </div>
          <IllustrationNote className="mt-8 max-w-2xl" />
        </div>
      </section>

      {/* Locations */}
      <section id="locations">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="flex flex-col gap-6 lg:col-span-8">
              <p className="eyebrow">Across India</p>
              <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
                Explore photo booths <em className="text-olive">by city</em>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-4">Rental and purchase enquiries are open in fifteen cities. Availability for your date is confirmed when you enquire.</p>
          </div>
          <ul className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
            {mainCities.map((c) => (
              <li key={c.slug} className="border-b border-r border-border">
                <Link href={cityPath(c.slug)} className="group flex items-center justify-between gap-6 px-7 py-8 transition-colors hover:bg-secondary/60">
                  <span className="flex flex-col gap-2">
                    <span className="font-serif text-3xl">{c.name}</span>
                    <span className="text-xs text-muted-foreground">{c.blurb}</span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={1.25} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-6">
            <ul className="flex flex-wrap gap-x-6 text-sm text-muted-foreground">
              {otherCities.map((c) => (
                <li key={c.slug}>
                  <Link href={cityPath(c.slug)} className="inline-flex min-h-8 items-center underline-offset-4 hover:text-foreground hover:underline">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
            <TextLink href="/locations">Explore all Indian cities</TextLink>
          </div>
        </div>
      </section>

      {/* Why Indian Booths */}
      <section className="bg-secondary/60">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-28">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="eyebrow">The standard</p>
            <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-6xl">
              Considered, from first look to <em className="text-olive">final frame.</em>
            </h2>
          </div>
          <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7">
            {reasons.map(({ title, text }) => (
              <li key={title} className="flex flex-col gap-3 border-t border-foreground/15 pt-6">
                <h3 className="font-serif text-2xl md:text-3xl">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ and final CTA */}
      <Faq items={homeFaqs} title="Questions, answered" />
      <FinalCta />
    </>
  )
}
