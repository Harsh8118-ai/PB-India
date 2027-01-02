import Link from 'next/link'
import { PageHero } from '@/components/site/page-hero'
import { ProductGrid } from '@/components/products/product-grid'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'
import { products, productPath } from '@/data/products'
import { crumbs } from '@/lib/breadcrumbs'
import type { Faq as FaqItem } from '@/types/product'

const faqs: FaqItem[] = [
  { q: 'How do I choose between photo booth formats?', a: 'Start with what you want guests to leave with: a printed keepsake, a video clip or a digital artwork. Then consider space, throughput and how much branding you need. The comparison table above and our guide to types of photo booths can help.' },
  { q: 'Are all formats available to rent and to buy?', a: 'Yes. Every format on this page is available through both a rental journey and a purchase journey.' },
  { q: 'Do the specifications reflect fixed hardware?', a: 'No. They are proposed standard configurations, with optional upgrades marked separately. Final hardware, dimensions and capacities are confirmed in your quote.' },
  { q: 'Which cities do these booths cover?', a: 'Enquiries are open across our listed service locations. See the locations page for current coverage.' },
]

const goals = [
  { goal: 'A printed keepsake', picks: ['instant-photo-booth', 'strip-photo-booth', 'magnet-photo-booth'] },
  { goal: 'A striking set piece in the room', picks: ['magazine-photo-booth', 'vintage-photo-booth', 'mirror-photo-booth'] },
  { goal: 'Shareable video or digital art', picks: ['360-photo-booth', 'ai-photo-booth'] },
  { goal: 'The highest image quality', picks: ['dslr-photo-booth'] },
] as const

/**
 * /products: compare every booth format.
 * All sections are static Server Component code in this file; no client files are needed.
 */
export function ProductsLanding() {
  const find = (label: string, p: (typeof products)[number]) => p.atAGlance.find((d) => d.label === label)?.value ?? '—'
  return (
    <>
      <PageHero
        eyebrow="Photo booth categories"
        title={
          <>
            Explore every <em className="text-olive">photo booth format</em>
          </>
        }
        intro="Indian Booths brings nine photo booth formats together so you can compare what each one produces, what it needs and where it works best. Every format can be rented for an event or bought as equipment."
        crumbs={crumbs.products}
      />

      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <h2 className="sr-only">All photo booth formats</h2>
          <ProductGrid products={products} headingLevel="h3" />
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-24">
          <div className="mb-10 flex flex-col gap-5">
            <p className="eyebrow">Compare</p>
            <h2 className="font-serif text-4xl md:text-5xl">The formats at a glance</h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-border bg-background">
            <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
              <caption className="sr-only">Comparison of photo booth formats by primary output, best use and footprint</caption>
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  <th scope="col" className="px-5 py-4 font-semibold">Booth</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Primary output</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Best for</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Footprint</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.slug} className="border-b border-border last:border-0">
                    <th scope="row" className="px-5 py-4 font-medium">
                      <Link href={productPath(p.slug)} className="inline-flex min-h-8 items-center text-olive-deep underline-offset-4 hover:underline">
                        {p.name}
                      </Link>
                    </th>
                    <td className="px-5 py-4 text-muted-foreground">{find('Primary output', p)}</td>
                    <td className="px-5 py-4 text-muted-foreground">{find('Best for', p)}</td>
                    <td className="px-5 py-4 text-muted-foreground">{find('Footprint', p)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-24">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <p className="eyebrow">Choose by goal</p>
          <h2 className="font-serif text-4xl md:text-5xl">What do you want guests to take away?</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Not sure where to start? Match the outcome you want to the formats that deliver it. Our guide to <Link href="/blog/types-of-photo-booths" className="text-olive-deep underline underline-offset-4">types of photo booths</Link> goes deeper.
          </p>
        </div>
        <ul className="flex flex-col border-t border-border lg:col-span-7">
          {goals.map((g) => (
            <li key={g.goal} className="grid gap-3 border-b border-border py-6 sm:grid-cols-[1fr_1.4fr]">
              <h3 className="font-serif text-2xl">{g.goal}</h3>
              <p className="flex flex-wrap gap-x-4 text-sm">
                {g.picks.map((slug) => {
                  const p = products.find((x) => x.slug === slug)
                  return p ? (
                    <Link key={slug} href={productPath(slug)} className="inline-flex min-h-8 items-center text-olive-deep underline-offset-4 hover:underline">
                      {p.name}
                    </Link>
                  ) : null
                })}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <Faq items={faqs} title="Choosing a photo booth" tone="band" />
      <FinalCta />
    </>
  )
}
