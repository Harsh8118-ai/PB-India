import Link from 'next/link'
import { PageHero } from './page-hero'
import { EnquiryLink } from '@/components/site/enquiry-link'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'
import { MediaFrame } from '@/components/site/media-frame'
import { Gallery } from '@/components/home/gallery'
import { eventTypes } from '@/data/events'
import { getProductOrThrow, productPath } from '@/data/products'
import { rentFaqs } from '@/data/faqs'

const steps = [
  { title: 'Tell us about your event', text: 'Share the event type, date, city, venue and expected guest count.' },
  { title: 'Choose a format', text: 'Pick a booth from the options above, or tell us your goal and we will suggest some.' },
  { title: 'Review your quote', text: 'You receive a quote that covers the booth, duration, customisation and logistics.' },
  { title: 'Approve designs', text: 'For custom templates and covers, you approve a proof before the day.' },
  { title: 'Enjoy the event', text: 'We deliver, set up, run the booth with an attendant and remove it afterwards.' },
]

export function RentPage() {
  return (
    <>
      <PageHero
        eyebrow="For events · Rent a booth"
        title="Rental experiences"
        intro="Choose the occasion, explore the booths that suit it and send an enquiry with your event details. Every format is available across our fifteen cities, with date-specific availability confirmed when you enquire."
        crumbs={[{ name: 'Rent' }]}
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

      <Gallery eyebrow="Moments we design for" title="Moments guests take home" />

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
