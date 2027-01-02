import Link from 'next/link'
import { PageHero } from '@/components/site/page-hero'
import { EnquiryLink } from '@/components/site/enquiry-link'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'
import { IllustrationNote, MediaFrame } from '@/components/site/media-frame'
import { eventTypes } from '@/data/events'
import { images } from '@/data/images'
import { getProductOrThrow, productPath } from '@/data/products'
import { rentFaqs } from '@/data/faqs'
import { crumbs } from '@/lib/breadcrumbs'

const steps = [
  { title: 'Tell us about your event', text: 'Share the event type, date, city, venue and expected guest count.' },
  { title: 'Choose a format', text: 'Pick a booth from the options above, or tell us your goal and we will suggest some.' },
  { title: 'Review your quote', text: 'You receive a quote that covers the booth, duration, customisation and logistics.' },
  { title: 'Approve designs', text: 'For custom templates and covers, you approve a proof before the day.' },
  { title: 'Enjoy the event', text: 'We deliver, set up, run the booth with an attendant and remove it afterwards.' },
]

/**
 * /rent: rental experiences by occasion.
 * All sections are static Server Component code in this file; no client files are needed.
 */
export function Rent() {
  return (
    <>
      <PageHero
        eyebrow="For events · Rent a booth"
        title="Rental experiences"
        intro="Choose the occasion, explore the booths that suit it and send an enquiry with your event details. Explore rental formats across our listed service locations, with date-specific availability confirmed when you enquire."
        crumbs={crumbs.rent}
      >
        <EnquiryLink intent="rent" className="self-start" location="rent-hero">
          Start a rental enquiry
        </EnquiryLink>
      </PageHero>

      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-5 py-16 md:px-8 lg:gap-28 lg:py-24">
        {eventTypes.map((e, i) => (
          <section key={e.slug} id={e.slug} className="grid scroll-mt-28 gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
            <MediaFrame
              image={e.image}
              label={e.name}
              sizes="(min-width: 1024px) 58vw, 100vw"
              className={`aspect-[3/2] lg:col-span-7 ${i % 2 ? 'rounded-tr-[6rem] lg:order-last' : 'rounded-tl-[6rem]'}`}
            />
            <div className="flex flex-col gap-6 lg:col-span-5">
              <p className="eyebrow">{String(i + 1).padStart(2, '0')} · Occasion</p>
              <h2 className="font-serif text-4xl leading-tight md:text-5xl">{e.name}</h2>
              <p className="text-base leading-relaxed text-muted-foreground">{e.detail}</p>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed">
                {e.considerations.map((c) => (
                  <li key={c} className="flex gap-3">
                    <span aria-hidden="true" className="text-olive-deep">—</span>
                    {c}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Popular choices: </span>
                {e.recommended.map((slug, j) => (
                  <span key={slug}>
                    {j > 0 && ', '}
                    <Link href={productPath(slug)} className="text-olive-deep underline-offset-4 hover:underline">
                      {getProductOrThrow(slug).name}
                    </Link>
                  </span>
                ))}
              </p>
              <EnquiryLink as="text" intent="rent" context={`Event type: ${e.name}`} location={`rent-event:${e.slug}`}>
                {`Enquire about ${e.name.split(' & ')[0].toLowerCase()}`}
              </EnquiryLink>
            </div>
          </section>
        ))}
      </div>

      {/* Gallery layout */}
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <div className="mb-14 flex flex-col gap-6">
            <p className="eyebrow">Moments we design for</p>
            <h2 className="max-w-3xl font-serif text-5xl leading-[1.05] text-balance md:text-7xl">Moments guests take home</h2>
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

      <section>
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-28">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="eyebrow">How renting works</p>
            <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-6xl">
              Five steps from enquiry to <em className="text-olive">event</em>
            </h2>
          </div>
          <ol className="flex flex-col border-t border-border lg:col-span-7">
            {steps.map((s, i) => (
              <li key={s.title} className="flex items-start gap-6 border-b border-border py-6">
                <span className="pt-1 text-[11px] text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-serif text-2xl">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faq items={rentFaqs} title="Renting a photo booth" tone="band" />
      <FinalCta title="Ready to book your photo booth?" location="rent-final" />
    </>
  )
}
