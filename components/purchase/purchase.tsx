import Link from 'next/link'
import { PageHero } from '@/components/site/page-hero'
import { EnquiryLink } from '@/components/site/enquiry-link'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'
import { MediaFrame } from '@/components/site/media-frame'
import { images } from '@/data/images'
import { products, productPath } from '@/data/products'
import { purchaseFaqs } from '@/data/faqs'
import { crumbs } from '@/lib/breadcrumbs'

const audiences = [
  { title: 'First-time founders', text: 'Starting a photo booth rental business and choosing a first format.' },
  { title: 'Photographers', text: 'Adding an event-friendly product alongside existing services.' },
  { title: 'Event and wedding companies', text: 'Bringing booths in-house instead of subcontracting them.' },
  { title: 'Venues and brands', text: 'Owning a booth for repeated use at your own events or sites.' },
]

const steps = [
  { title: 'Explore the formats', text: 'Review each booth page and compare standard and optional configuration.' },
  { title: 'Share your plan', text: 'Tell us who you plan to serve, which cities and how many events you expect.' },
  { title: 'Receive a configuration and quote', text: 'We outline the standard setup, upgrades that make sense and the quote.' },
  { title: 'Onboarding', text: 'Optional training and setup support help you run your first events confidently.' },
]

/**
 * /purchase: buying photo booth equipment.
 * All sections are static Server Component code in this file; no client files are needed.
 */
export function Purchase() {
  return (
    <>
      <PageHero
        eyebrow="Buy a photo booth"
        title={
          <>
            Purchase <em className="text-olive">photo booth</em> equipment
          </>
        }
        intro="Every format is available to buy. Each product page separates the proposed standard configuration from optional upgrades, so you can plan an investment that fits."
        crumbs={crumbs.purchase}
      >
        <EnquiryLink intent="purchase" variant="purchase" className="self-start" location="purchase-hero">
          Start a purchase enquiry
        </EnquiryLink>
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 md:px-8 lg:grid-cols-12 lg:pb-24">
        <MediaFrame image={images.purchase} sizes="(min-width: 1024px) 45vw, 100vw" showTag className="aspect-[4/5] rounded-tl-[6rem] lg:col-span-6 lg:aspect-auto lg:min-h-[36rem] lg:rounded-tl-[9rem]" />
        <div className="flex flex-col justify-center gap-8 lg:col-span-6 lg:pl-8">
          <p className="eyebrow">Who it is for</p>
          <ul className="grid gap-6 sm:grid-cols-2">
            {audiences.map((a) => (
              <li key={a.title} className="flex flex-col gap-2 border-t border-border pt-4">
                <h2 className="font-serif text-2xl">{a.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-olive-soft">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-24">
          <div className="mb-10 flex flex-col gap-5">
            <p className="eyebrow">Equipment</p>
            <h2 className="font-serif text-4xl md:text-5xl">Choose a format to explore</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-foreground/70">Each page lists a proposed standard configuration and optional upgrades. Pricing is quoted per enquiry.</p>
          </div>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`${productPath(p.slug)}#buy`} className="flex h-full flex-col gap-4 rounded-tr-[3rem] border border-foreground/10 bg-background p-6 transition-colors hover:border-foreground">
                  <h3 className="font-serif text-2xl">{p.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                  <div>
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-olive-deep">Standard configuration</p>
                    <ul className="flex flex-col gap-1 text-xs leading-relaxed text-muted-foreground">
                      {p.purchaseConfiguration.standard.slice(0, 3).map((s) => (
                        <li key={s}>— {s}</li>
                      ))}
                    </ul>
                  </div>
                  <span className="mt-auto text-xs font-semibold uppercase tracking-[0.14em] text-olive-deep">View configuration</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-24">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <p className="eyebrow">How buying works</p>
          <h2 className="font-serif text-4xl md:text-5xl">From first question to first event</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            New to the industry? Read our guide on <Link href="/blog/how-to-start-a-photo-booth-business-in-india" className="text-olive-deep underline underline-offset-4">how to start a photo booth business in India</Link> before you decide.
          </p>
        </div>
        <ol className="flex flex-col border-t border-border lg:col-span-7">
          {steps.map((s, i) => (
            <li key={s.title} className="grid gap-2 border-b border-border py-6 sm:grid-cols-[3rem_1fr]">
              <span className="text-[11px] tracking-[0.2em] text-olive-deep">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-serif text-2xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Faq items={purchaseFaqs} title="Buying a photo booth" tone="band" />
      <FinalCta title="Ready to explore equipment?" location="purchase-final" />
    </>
  )
}
