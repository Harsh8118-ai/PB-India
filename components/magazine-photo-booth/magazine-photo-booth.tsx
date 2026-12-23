import Link from 'next/link'
import { Breadcrumbs } from '@/components/site/breadcrumbs'
import { EnquiryLink } from '@/components/site/enquiry-link'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'
import { IllustrationNote, MediaFrame } from '@/components/site/media-frame'
import { ProductGrid } from '@/components/products/product-grid'
import { ChecklistBlock, SpecBadge } from '@/components/products/product-parts'
import { getPost } from '@/data/blogs'
import { cities, cityPath } from '@/data/cities'
import { getEventType } from '@/data/events'
import { images } from '@/data/images'
import { getProductOrThrow } from '@/data/products'
import { crumbs } from '@/lib/breadcrumbs'

const SLUG = 'magazine-photo-booth' as const

const sectionLinks = [
  { href: '#overview', name: 'Overview' },
  { href: '#how-it-works', name: 'How it works' },
  { href: '#specifications', name: 'Specifications' },
  { href: '#rent', name: 'Rent' },
  { href: '#buy', name: 'Buy' },
  { href: '#faq', name: 'FAQ' },
]

/**
 * Magazine Photo Booth page.
 *
 * All static sections are Server Component code in this file, so this page can be
 * restyled or re-ordered without touching any other product. The page has no
 * client-only interaction, so it has no client files.
 * Content comes from `data/products`; metadata and JSON-LD live in the route file.
 */
export function MagazinePhotoBooth() {
  const product = getProductOrThrow(SLUG)
  const events = product.eventSlugs.map(getEventType).filter((e): e is NonNullable<typeof e> => Boolean(e))
  const related = product.related.map(getProductOrThrow)
  const posts = product.blogSlugs.map(getPost).filter((p): p is NonNullable<typeof p> => Boolean(p))
  const galleryLead = product.image ?? images.galleryWedding

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-5 pt-8 md:px-8 lg:pt-12">
        <Breadcrumbs items={crumbs.product(product)} />
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-5 lg:pb-6">
            <p className="eyebrow">{product.kicker}</p>
            <h1 className="font-serif text-5xl leading-[1.02] text-balance md:text-7xl">{product.name}</h1>
            <p className="font-serif text-2xl italic text-olive-deep">{product.tagline}</p>
            <p className="text-base leading-relaxed text-muted-foreground">{product.summary}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <EnquiryLink intent="rent" product={product} location={`product-hero:${product.slug}`}>
                Rent this booth
              </EnquiryLink>
              <EnquiryLink intent="purchase" product={product} variant="outline" location={`product-hero:${product.slug}`}>
                Buy this booth
              </EnquiryLink>
            </div>
          </div>
          <MediaFrame image={product.image} label={product.name} sizes="(min-width: 1024px) 58vw, 100vw" priority showTag className="aspect-[4/5] rounded-2xl lg:col-span-7 lg:aspect-[5/4]" />
        </div>
      </section>

      {/* In-page navigation */}
      <nav aria-label={`${product.slug} page sections`} className="sticky top-20 z-30 mt-12 border-y border-border bg-background">
        <ul className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-5 md:px-8">
          {sectionLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="block whitespace-nowrap py-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground">
                {l.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Overview */}
      <section id="overview" className="mx-auto grid max-w-7xl scroll-mt-36 gap-10 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-4">
          <p className="eyebrow">Overview</p>
        </div>
        <div className="flex flex-col gap-6 lg:col-span-7 lg:col-start-6">
          <h2 className="sr-only">About the {product.name}</h2>
          {product.introduction.map((para, i) => (
            <p key={i} className={i === 0 ? 'font-serif text-3xl leading-snug text-pretty md:text-4xl' : 'text-base leading-relaxed text-muted-foreground'}>
              {para}
            </p>
          ))}
          <div className="mt-2 rounded-2xl bg-card p-6 md:p-8">
            <h3 className="eyebrow mb-3">The experience</h3>
            <p className="text-base leading-relaxed">{product.experience}</p>
          </div>
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {product.atAGlance.map((d) => (
              <div key={d.label} className="flex flex-col gap-1 bg-background p-5">
                <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{d.label}</dt>
                <dd className="text-sm font-medium">{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-36 bg-card">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-24">
          <div className="mb-12 flex flex-col gap-5">
            <p className="eyebrow">How it works</p>
            <h2 className="font-serif text-4xl md:text-5xl">From first pose to finished photo</h2>
          </div>
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {product.howItWorks.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-3 border-t border-foreground/20 pt-5">
                <span className="text-[11px] tracking-[0.2em] text-olive-deep">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-serif text-2xl">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-16 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {product.highlights.map((h) => (
              <li key={h.title} className="flex flex-col gap-2">
                <h3 className="text-sm font-semibold">{h.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{h.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Specifications */}
      <section id="specifications" className="mx-auto max-w-7xl scroll-mt-36 px-5 py-20 md:px-8 lg:py-24">
        <div className="mb-10 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <p className="eyebrow">Specifications</p>
            <h2 className="font-serif text-4xl md:text-5xl">{product.name} in detail</h2>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-6 lg:col-start-7">
            <p className="text-sm leading-relaxed text-muted-foreground">
              These are proposed specifications for the standard configuration. Exact hardware, dimensions, speeds and capacities are confirmed in your quote, and are not guaranteed by this page.
            </p>
            <p className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <SpecBadge status="standard" /> part of the base configuration
              <SpecBadge status="optional" /> available as an add-on or upgrade
            </p>
          </div>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {product.specGroups.map((group) => (
            <section key={group.id} aria-labelledby={`spec-${group.id}`} className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <h3 id={`spec-${group.id}`} className="mb-5 font-serif text-2xl">
                {group.title}
              </h3>
              <dl className="divide-y divide-border">
                {group.items.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1.5 py-4 first:pt-0 last:pb-0">
                    <dt className="flex items-center justify-between gap-3 text-sm font-medium">
                      {item.label}
                      <SpecBadge status={item.status} />
                    </dt>
                    <dd className="text-sm leading-relaxed text-muted-foreground">{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </section>

      {/* Rent and buy: two separate journeys */}
      <section className="px-5 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
          <article id="rent" className="flex scroll-mt-36 flex-col gap-8 rounded-2xl bg-foreground p-8 text-background md:p-12">
            <div className="flex flex-col gap-4">
              <p className="eyebrow on-dark">Rent</p>
              <h2 className="font-serif text-4xl text-balance">Rent the {product.name} for your event</h2>
              <p className="text-sm leading-relaxed text-background/75">Proposed rental inclusions. Final terms are confirmed in your quote.</p>
            </div>
            <ChecklistBlock title="Included as standard" items={product.rentalInclusions.standard} tone="dark" />
            <ChecklistBlock title="Optional extras" items={product.rentalInclusions.optional} tone="dark" />
            <EnquiryLink intent="rent" product={product} variant="light" className="self-start" location={`product-rent:${product.slug}`}>
              Send a rental enquiry
            </EnquiryLink>
          </article>
          <article id="buy" className="flex scroll-mt-36 flex-col gap-8 rounded-2xl bg-olive-soft p-8 md:p-12">
            <div className="flex flex-col gap-4">
              <p className="eyebrow">Buy</p>
              <h2 className="font-serif text-4xl text-balance">Own a {product.name}</h2>
              <p className="text-sm leading-relaxed text-foreground/70">Proposed purchase configuration. Final configuration and pricing are confirmed in your quote.</p>
            </div>
            <ChecklistBlock title="Standard configuration" items={product.purchaseConfiguration.standard} tone="light" />
            <ChecklistBlock title="Optional upgrades" items={product.purchaseConfiguration.optional} tone="light" />
            <EnquiryLink intent="purchase" product={product} variant="purchase" className="self-start" location={`product-buy:${product.slug}`}>
              Request purchase information
            </EnquiryLink>
          </article>
        </div>
      </section>

      {/* Use cases and event types */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-24">
        <div className="flex flex-col gap-6 lg:col-span-6">
          <p className="eyebrow">Ideal use cases</p>
          <h2 className="font-serif text-4xl md:text-5xl">Where the {product.shortName} booth works best</h2>
          <ul className="flex flex-col border-t border-border">
            {product.useCases.map((u) => (
              <li key={u} className="border-b border-border py-4 text-base">
                {u}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-6 lg:col-span-5 lg:col-start-8">
          <p className="eyebrow">Event types</p>
          <ul className="flex flex-col gap-4">
            {events.map((e) => (
              <li key={e.slug}>
                <Link href={`/rent#${e.slug}`} className="group flex flex-col gap-1 rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground">
                  <span className="font-serif text-2xl">{e.name}</span>
                  <span className="text-sm text-muted-foreground">{e.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery layout */}
      <section id="gallery" className="mx-auto max-w-7xl scroll-mt-36 px-5 pb-20 md:px-8 lg:pb-24">
        <h2 className="mb-10 font-serif text-4xl md:text-5xl">Moments guests take home</h2>
        <ul className="grid gap-5 md:grid-cols-12">
          <li className="md:col-span-7 md:row-span-2">
            <MediaFrame image={galleryLead} label={product.name} sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[4/3] rounded-tl-[5rem] md:aspect-auto md:h-full md:min-h-[26rem]" />
          </li>
          <li className="md:col-span-5">
            <MediaFrame image={images.galleryFamily} sizes="(min-width: 768px) 42vw, 100vw" className="aspect-[3/2] rounded-2xl" />
          </li>
          <li className="md:col-span-5">
            <MediaFrame image={images.galleryGarden} sizes="(min-width: 768px) 42vw, 100vw" className="aspect-[3/2] rounded-2xl" />
          </li>
        </ul>
        <IllustrationNote className="mt-6 max-w-2xl" />
      </section>

      {/* Availability by city */}
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-20">
          <div className="mb-8 flex flex-col gap-4">
            <p className="eyebrow">Locations</p>
            <h2 className="font-serif text-3xl md:text-4xl">{product.name} by city</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">Open your city for local venue notes, planning advice and enquiry links covering every booth, including the {product.shortName}. Availability for your date is confirmed when you enquire.</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {cities.map((c) => (
              <li key={c.slug}>
                <Link href={cityPath(c.slug)} className="inline-flex rounded-full border border-border bg-background px-4 py-2 text-sm transition-colors hover:border-foreground">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related booths */}
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <div className="mb-16 flex flex-col gap-6">
            <p className="eyebrow">Keep exploring</p>
            <h2 className="max-w-3xl font-serif text-5xl leading-[1.05] text-balance md:text-6xl">
              Related <em className="text-olive">booths</em>
            </h2>
          </div>
          <ProductGrid products={related} />
        </div>
      </section>

      {/* Related guides */}
      {posts.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-20 md:px-8 lg:pt-24">
          <h2 className="mb-8 font-serif text-4xl">Guides worth reading</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="flex h-full flex-col gap-3 border border-border bg-card p-6 transition-colors hover:border-foreground">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-olive-deep">{post.category}</span>
                  <span className="font-serif text-2xl leading-snug">{post.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* FAQ */}
      <div id="faq" className="scroll-mt-36">
        <Faq items={product.faqs} title={`About the ${product.name}`} />
      </div>

      {/* Final CTA */}
      <FinalCta
        title={`Plan your ${product.name} experience.`}
        text="Send an enquiry and we will help you shape the right setup for your occasion."
        product={product}
        location={`product-final:${product.slug}`}
      />
    </>
  )
}
