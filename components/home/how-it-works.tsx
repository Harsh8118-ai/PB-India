import { CtaLink } from '@/components/site/cta'
import { cn } from '@/lib/utils'

const journeys = [
  {
    label: 'Rental journey',
    title: 'Renting for an event',
    steps: ['Explore photo booths', 'Choose your event experience', 'Send an enquiry'],
    cta: { href: '/enquire?type=rental', text: 'Start a rental enquiry', variant: 'primary' as const },
    tone: 'bg-card border border-border',
  },
  {
    label: 'Purchase journey',
    title: 'Purchasing equipment',
    steps: ['Explore equipment', 'Discover product details', 'Request purchase information'],
    cta: { href: '/enquire?type=purchase', text: 'Start a purchase enquiry', variant: 'outline' as const },
    tone: 'bg-secondary',
  },
]

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
      <div className="mb-14 flex flex-col gap-6">
        <p className="eyebrow">How it works</p>
        <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
          Two clear <em className="text-olive">journeys.</em>
        </h2>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {journeys.map((j) => (
          <article key={j.label} className={cn('flex flex-col gap-10 p-8 md:p-12', j.tone)}>
            <div className="flex flex-col gap-5">
              <p className="eyebrow">{j.label}</p>
              <h3 className="font-serif text-4xl">{j.title}</h3>
            </div>
            <ol className="flex flex-col border-t border-foreground/15">
              {j.steps.map((s, i) => (
                <li key={s} className="flex items-center gap-6 border-b border-foreground/15 py-5 text-sm">
                  <span className="text-[11px] text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                  {s}
                </li>
              ))}
            </ol>
            <CtaLink href={j.cta.href} variant={j.cta.variant} arrow className="self-start">
              {j.cta.text}
            </CtaLink>
          </article>
        ))}
      </div>
    </section>
  )
}
