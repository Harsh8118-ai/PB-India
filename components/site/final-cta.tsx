import { EnquiryLink } from './enquiry-link'

export function FinalCta({
  title = 'Plan your photo booth experience.',
  text = 'Tell us about your event or what you would like to buy. We will help you choose the right format.',
  product,
  city,
  location = 'final-cta',
}: {
  title?: string
  text?: string
  product?: { slug: string; name: string }
  city?: { slug: string; name: string }
  location?: string
}) {
  return (
    <section className="bg-foreground text-background">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-10 px-5 py-20 md:px-8 lg:flex-row lg:items-end lg:justify-between lg:py-28">
        <div className="flex max-w-2xl flex-col gap-6">
          <p className="eyebrow on-dark">Start an enquiry</p>
          <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">{title}</h2>
          <p className="max-w-lg text-sm leading-loose text-background/75">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <EnquiryLink intent="rent" product={product} city={city} location={location} variant="light">
            Rent for an event
          </EnquiryLink>
          <EnquiryLink intent="purchase" product={product} city={city} location={location} variant="outline-light">
            Enquire to buy
          </EnquiryLink>
        </div>
      </div>
    </section>
  )
}
