import type { Product } from '@/types/product'

export function ProductOverview({ product }: { product: Product }) {
  return (
    <section id="overview" className="mx-auto grid max-w-7xl scroll-mt-36 gap-10 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-24">
      <div className="lg:col-span-4">
        <p className="eyebrow">Overview</p>
      </div>
      <div className="flex flex-col gap-6 lg:col-span-7 lg:col-start-6">
        <h2 className="sr-only">About the {product.name}</h2>
        {product.introduction.map((para, i) => (
          <p key={i} className={i === 0 ? 'font-serif text-3xl leading-snug text-pretty md:text-4xl' : 'text-base leading-relaxed text-muted-foreground'}>
            {para}
          </p>
        ))}
        <div className="mt-2 rounded-2xl bg-card p-6 md:p-8">
          <h3 className="eyebrow mb-3">The experience</h3>
          <p className="text-base leading-relaxed">{product.experience}</p>
        </div>
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {product.atAGlance.map((d) => (
            <div key={d.label} className="flex flex-col gap-1 bg-background p-5">
              <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{d.label}</dt>
              <dd className="text-sm font-medium">{d.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
