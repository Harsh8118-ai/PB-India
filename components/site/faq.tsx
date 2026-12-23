import type { Faq as FaqItem } from '@/types/product'

export function Faq({ items, title = 'Frequently asked questions', eyebrow = 'FAQ', tone = 'plain' }: { items: FaqItem[]; title?: string; eyebrow?: string; tone?: 'plain' | 'band' }) {
  return (
    <section className={tone === 'band' ? 'bg-secondary/60' : undefined}>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-28">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="font-serif text-4xl leading-[1.08] text-balance md:text-5xl">{title}</h2>
        </div>
        <div className="lg:col-span-8">
          <div className="border-t border-border">
            {items.map((item) => (
              <details key={item.q} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-base font-medium marker:content-none [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base font-medium">{item.q}</h3>
                  <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-lg leading-none transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
