import type { Product } from '@/types/product'

export function ProductHowItWorks({ product }: { product: Product }) {
  return (
    <section id="how-it-works" className="scroll-mt-36 bg-card">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-24">
        <div className="mb-12 flex flex-col gap-5">
          <p className="eyebrow">How it works</p>
          <h2 className="font-serif text-4xl md:text-5xl">From first pose to finished photo</h2>
        </div>
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {product.howItWorks.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-3 border-t border-foreground/20 pt-5">
              <span className="text-[11px] tracking-[0.2em] text-olive-deep">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-serif text-2xl">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-16 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {product.highlights.map((h) => (
            <li key={h.title} className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold">{h.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{h.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
