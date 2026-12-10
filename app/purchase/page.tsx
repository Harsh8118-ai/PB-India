import type { Metadata } from 'next'
import Image from 'next/image'
import { PageIntro } from '@/components/site/page-intro'
import { CtaLink } from '@/components/site/cta'
import { BoothCard } from '@/components/home/category-grid'
import { Faq } from '@/components/site/faq'
import { booths } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Purchase Photo Booths',
  description: 'Explore photo booth equipment available to purchase and request product information.',
}

const considerations = [
  { title: 'Your audience', text: 'Weddings, corporate clients and brands often look for different booth experiences.' },
  { title: 'Space & transport', text: 'Consider the venues you serve and how equipment will travel between events.' },
  { title: 'Customisation', text: 'Think about branding, overlays and backdrops your clients may request.' },
  { title: 'Support needs', text: 'Ask about setup guidance and product information when you enquire.' },
]

const purchaseFaqs = [
  { q: 'Which booths can I purchase?', a: 'Booths marked with the Purchase label are available to explore for purchase. Each product page includes a purchase information section.' },
  { q: 'Where can I find pricing?', a: 'Pricing and commercial terms are shared directly in response to a purchase enquiry.' },
  { q: 'Do you share technical specifications?', a: 'Yes. Detailed specifications are provided on request as part of the purchase enquiry.' },
]

export default function PurchasePage() {
  const forSale = booths.filter((b) => b.purchasable)
  return (
    <div className="bg-olive-soft/30">
      <PageIntro
        crumbs={[{ href: '/', name: 'Home' }, { name: 'Purchase' }]}
        eyebrow="For Businesses · Purchase"
        title="Photo booth equipment"
        text="For event companies, venues and entrepreneurs. Explore equipment, review product details and request purchase information."
      >
        <CtaLink href="/enquire?type=purchase" variant="purchase" className="self-start">
          Purchase Enquiry
        </CtaLink>
      </PageIntro>

      <section id="equipment" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-20 md:px-8 lg:py-24">
        <p className="eyebrow mb-10">Explore Equipment</p>
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {forSale.map((b, i) => (
            <li key={b.slug} className={i % 2 ? 'md:mt-20' : ''}>
              <BoothCard booth={b} imgClass="aspect-[4/3]" sizes="(min-width: 768px) 50vw, 100vw" />
            </li>
          ))}
        </ul>
      </section>

      <section id="business" className="scroll-mt-28 bg-card">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-24">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="eyebrow">Business Opportunities</p>
            <h2 className="font-serif text-4xl font-medium leading-tight text-balance md:text-5xl">Thinking about a photo booth business?</h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              A few considerations to discuss with our team. Every business is different, so we focus on helping you understand the
              equipment rather than making promises about outcomes.
            </p>
            <div className="relative mt-2 aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <Image src="/images/purchase.png" alt="Studio photograph of photo booth equipment" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
          <ul className="grid gap-x-10 gap-y-8 self-center sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {considerations.map((c) => (
              <li key={c.title} className="flex flex-col gap-2 border-t border-border pt-5">
                <h3 className="font-serif text-2xl">{c.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq items={purchaseFaqs} title="Purchase questions" />
    </div>
  )
}
