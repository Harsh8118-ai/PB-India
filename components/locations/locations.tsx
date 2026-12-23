import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/site/page-hero'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'
import { cities, cityPath } from '@/data/cities'
import { crumbs } from '@/lib/breadcrumbs'
import type { Faq as FaqItem } from '@/types/product'

const faqs: FaqItem[] = [
  { q: 'Which cities do you cover?', a: 'Rental and purchase enquiries are open for Delhi, Noida, Gurugram, Faridabad, Jaipur, Udaipur, Dehradun, Chandigarh, Mumbai, Pune, Bengaluru, Hyderabad, Ahmedabad, Gandhinagar and Bhopal.' },
  { q: 'Is every booth available in every city?', a: 'All nine formats are offered for enquiry in each listed city. Availability for your date and venue is confirmed when you enquire.' },
  { q: 'My city is not listed. Can I still enquire?', a: 'Yes. Choose “Other city” in the enquiry form and tell us your venue and date. We will confirm whether we can support it.' },
]

/**
 * /locations: index of every city landing page.
 * All sections are static Server Component code in this file; no client files are needed.
 */
export function Locations() {
  return (
    <>
      <PageHero
        eyebrow="Locations"
        title={
          <>
            Photo booths in <em className="text-olive">fifteen cities</em>
          </>
        }
        intro={`Indian Booths is based in Delhi NCR and takes rental and purchase enquiries across India. Each city page covers local venue types, planning notes and the formats that suit them.`}
        crumbs={crumbs.locations}
      />
      <h2 className="sr-only">All locations</h2>
      <section id="locations">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <ul className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
            {cities.map((c) => (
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
        </div>
      </section>
      <Faq items={faqs} title="About our locations" tone="band" />
      <FinalCta />
    </>
  )
}
