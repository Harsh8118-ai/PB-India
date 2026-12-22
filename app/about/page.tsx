import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/pages/page-hero'
import { FinalCta } from '@/components/site/final-cta'
import { MediaFrame } from '@/components/site/media-frame'
import { images } from '@/data/images'
import { buildMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildMetadata({
  title: 'About Indian Booths',
  description: 'Indian Booths is a photo booth discovery, rental and equipment platform for India, based in Delhi NCR. See what we do and how we help you choose.',
  path: '/about',
})

const pillars = [
  { title: 'Discover', text: 'Compare nine photo booth formats on what they produce, what they need and where they work best.' },
  { title: 'Rent', text: 'Choose a format by occasion and send an enquiry for your event, date and city.' },
  { title: 'Buy', text: 'Explore booth configurations and optional upgrades if you are building a business or adding to one.' },
]

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            A clearer way to find the <em className="text-olive">right photo booth</em>
          </>
        }
        intro="Indian Booths is a photo booth discovery, rental and equipment platform for India. We are based in Delhi NCR and take enquiries across the country."
        crumbs={[{ name: 'About' }]}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 md:px-8 lg:grid-cols-12 lg:pb-24">
        <MediaFrame image={images.intro} sizes="(min-width: 1024px) 40vw, 100vw" showTag className="aspect-[4/5] rounded-tl-[6rem] lg:col-span-5 lg:rounded-tl-[9rem]" />
        <div className="flex flex-col justify-center gap-6 lg:col-span-6 lg:col-start-7">
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">Why Indian Booths exists</h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            Photo booths come in many formats, and most people meet them one at a time, at someone else’s event. That makes choosing hard: it is difficult to know what separates a magazine booth from a mirror booth, or what a 360 platform actually needs on the day.
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            Indian Booths puts the formats side by side with plain-language explanations, proposed specifications and guides, so hosts, planners and entrepreneurs can decide with confidence and then enquire.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Specifications on this site are proposed standard configurations. We confirm the exact details for your event or purchase in your quote, and we never publish prices or claims we cannot stand behind.
          </p>
        </div>
      </section>
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-24">
          <h2 className="mb-12 font-serif text-4xl md:text-5xl">What we do</h2>
          <ul className="grid gap-8 md:grid-cols-3">
            {pillars.map((p) => (
              <li key={p.title} className="flex flex-col gap-3 border-t border-foreground/20 pt-5">
                <h3 className="font-serif text-3xl">{p.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-sm text-muted-foreground">
            Start with the <Link href="/products" className="text-olive-deep underline underline-offset-4">photo booth formats</Link>, read our <Link href="/blog" className="text-olive-deep underline underline-offset-4">guides</Link>, or see the <Link href="/locations" className="text-olive-deep underline underline-offset-4">cities we cover</Link>.
          </p>
        </div>
      </section>
      <FinalCta />
    </>
  )
}
