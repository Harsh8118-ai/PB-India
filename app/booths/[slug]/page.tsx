import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { booths, getBooth } from '@/lib/site-data'
import { Breadcrumbs } from '@/components/site/page-intro'
import { CtaLink } from '@/components/site/cta'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'
import { BoothCard } from '@/components/home/category-grid'
import { ProductSubnav } from '@/components/product/product-subnav'

export function generateStaticParams() {
  return booths.map((b) => ({ slug: b.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const booth = getBooth((await params).slug)
  if (!booth) return {}
  return { title: booth.name, description: booth.summary }
}

const galleryExtras = [
  { src: '/images/gallery-1.png', alt: 'Guests sharing a fresh photo strip at a wedding' },
  { src: '/images/gallery-4.png', alt: 'A family posing together at a photo booth' },
  { src: '/images/gallery-3.png', alt: 'A floral photo booth set at a garden party' },
]

export default async function BoothPage({ params }: { params: Promise<{ slug: string }> }) {
  const booth = getBooth((await params).slug)
  if (!booth) notFound()

  const index = booths.findIndex((b) => b.slug === booth.slug)
  const related = [1, 2, 3].map((n) => booths[(index + n) % booths.length])
  const rentalHref = `/enquire?type=rental&booth=${encodeURIComponent(booth.name)}`
  const purchaseHref = `/enquire?type=purchase&booth=${encodeURIComponent(booth.name)}`

  const faqs = [
    { q: `What events suit the ${booth.name}?`, a: `It works well for ${booth.applications.slice(0, 3).join(', ').toLowerCase()} and similar occasions. Share your event details and the team can advise.` },
    { q: 'How much space does it need?', a: 'Space and setup requirements depend on the venue. These details are shared in response to your enquiry.' },
    { q: 'Can it be customised for my event?', a: 'Designs, overlays and backdrops can typically be tailored. Mention your theme or branding in your enquiry.' },
    booth.purchasable
      ? { q: 'Can I purchase this booth?', a: 'Yes, this booth is available to explore for purchase. Submit a purchase enquiry to receive product information.' }
      : { q: 'Is this booth available to purchase?', a: 'This booth is currently presented for rental. You can still ask about purchase options in your enquiry.' },
  ]

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pt-10 md:px-8 lg:pt-14">
        <Breadcrumbs items={[{ href: '/', name: 'Home' }, { href: '/booths', name: 'Explore Booths' }, { name: booth.name }]} />
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-5 lg:pb-6">
            <p className="eyebrow">Photo Booth Category</p>
            <h1 className="font-serif text-5xl font-medium leading-[1.02] text-balance md:text-7xl">{booth.name}</h1>
            <p className="font-serif text-2xl italic text-olive-deep">{booth.tagline}</p>
            <p className="text-base leading-relaxed text-muted-foreground">{booth.summary}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <CtaLink href={rentalHref}>Enquire to Rent</CtaLink>
              {booth.purchasable && (
                <CtaLink href={purchaseHref} variant="outline">
                  Purchase Information
                </CtaLink>
              )}
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted lg:col-span-7 lg:aspect-[5/4]">
            <Image src={booth.image} alt={booth.imageAlt} fill priority sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <ProductSubnav purchasable={booth.purchasable} />

      <section id="overview" className="mx-auto grid max-w-7xl scroll-mt-36 gap-10 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-4">
          <p className="eyebrow">Overview</p>
        </div>
        <div className="flex flex-col gap-6 lg:col-span-7 lg:col-start-6">
          {booth.overview.map((p, i) => (
            <p key={i} className={i === 0 ? 'font-serif text-3xl leading-snug text-pretty md:text-4xl' : 'text-base leading-relaxed text-muted-foreground'}>
              {p}
            </p>
          ))}
          <div className="mt-4 rounded-2xl bg-card p-6 md:p-8">
            <p className="eyebrow mb-3">The Experience</p>
            <p className="text-base leading-relaxed">{booth.experience}</p>
          </div>
        </div>
      </section>

      <section id="features" className="scroll-mt-36 bg-card">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-24">
          <div className="flex flex-col gap-10 lg:col-span-7">
            <h2 className="font-serif text-4xl font-medium md:text-5xl">Features</h2>
            <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {booth.features.map((f) => (
                <li key={f.title} className="flex flex-col gap-2 border-t border-border pt-5">
                  <h3 className="font-serif text-2xl">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-4 lg:col-start-9">
            <h2 className="font-serif text-4xl font-medium md:text-5xl">At a glance</h2>
            <dl className="divide-y divide-border border-y border-border">
              {booth.details.map((d) => (
                <div key={d.label} className="flex justify-between gap-4 py-4 text-sm">
                  <dt className="text-muted-foreground">{d.label}</dt>
                  <dd className="text-right font-medium">{d.value}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Detailed technical specifications are shared on enquiry.
            </p>
          </div>
        </div>
      </section>

      <section id="applications" className="mx-auto max-w-7xl scroll-mt-36 px-5 py-20 md:px-8 lg:py-24">
        <p className="eyebrow mb-8">Event Applications</p>
        <ul className="flex flex-col divide-y divide-border border-y border-border md:flex-row md:divide-x md:divide-y-0">
          {booth.applications.map((a) => (
            <li key={a} className="flex-1 py-6 font-serif text-2xl md:px-6 md:py-10 md:first:pl-0">
              {a}
            </li>
          ))}
        </ul>
      </section>

      <section id="gallery" className="mx-auto max-w-7xl scroll-mt-36 px-5 pb-20 md:px-8 lg:pb-24">
        <h2 className="mb-10 font-serif text-4xl font-medium md:text-5xl">Gallery</h2>
        <ul className="grid gap-5 md:grid-cols-12">
          <li className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted md:col-span-7 md:row-span-2 md:aspect-auto">
            <Image src={booth.image} alt={booth.imageAlt} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
          </li>
          {galleryExtras.slice(0, 2).map((g) => (
            <li key={g.src} className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-muted md:col-span-5">
              <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </section>

      <section id="enquire" className="scroll-mt-36 px-5 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
          <article className="flex flex-col gap-6 rounded-2xl bg-foreground p-8 text-background md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-olive-soft">Rental Enquiry</p>
            <h2 className="font-serif text-4xl font-medium text-balance">{`Rent the ${booth.name} for your event`}</h2>
            <p className="text-base leading-relaxed text-background/75">
              Share your event date, location and guest details. The team will respond with availability and next steps.
            </p>
            <CtaLink href={rentalHref} variant="light" className="self-start">
              Send a Rental Enquiry
            </CtaLink>
          </article>
          {booth.purchasable ? (
            <article id="purchase" className="flex scroll-mt-36 flex-col gap-6 rounded-2xl bg-olive-soft p-8 md:p-12">
              <p className="eyebrow">Purchase Information</p>
              <h2 className="font-serif text-4xl font-medium text-balance">Interested in owning this booth?</h2>
              <p className="text-base leading-relaxed text-foreground/70">
                For event companies, venues and entrepreneurs. Request product details, configuration options and purchase
                information.
              </p>
              <CtaLink href={purchaseHref} variant="purchase" className="self-start">
                Request Purchase Information
              </CtaLink>
            </article>
          ) : (
            <article className="flex flex-col gap-6 rounded-2xl bg-stone p-8 md:p-12">
              <p className="eyebrow">Explore Equipment</p>
              <h2 className="font-serif text-4xl font-medium text-balance">Looking to purchase a booth?</h2>
              <p className="text-base leading-relaxed text-foreground/70">
                This booth is presented for rental. Explore the equipment available for purchase in our dedicated section.
              </p>
              <CtaLink href="/purchase" variant="outline" className="self-start">
                View Equipment
              </CtaLink>
            </article>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-20 md:px-8 lg:pt-28">
        <h2 className="mb-10 font-serif text-4xl font-medium md:text-5xl">Related booths</h2>
        <ul className="grid gap-10 md:grid-cols-3">
          {related.map((b) => (
            <li key={b.slug}>
              <BoothCard booth={b} imgClass="aspect-[4/5]" sizes="(min-width: 768px) 33vw, 100vw" />
            </li>
          ))}
        </ul>
      </section>

      <Faq items={faqs} title={`About the ${booth.shortName} booth`} />
      <FinalCta title={`Plan your ${booth.name} experience.`} text="Send an enquiry and the team will help you shape the right experience for your occasion." />
    </>
  )
}
