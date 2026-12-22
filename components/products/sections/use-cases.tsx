import Link from 'next/link'
import type { Product } from '@/types/product'
import { getEventType } from '@/data/events'

export function ProductUseCases({ product }: { product: Product }) {
  const events = product.eventSlugs.map(getEventType).filter((e): e is NonNullable<typeof e> => Boolean(e))
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-24">
      <div className="flex flex-col gap-6 lg:col-span-6">
        <p className="eyebrow">Ideal use cases</p>
        <h2 className="font-serif text-4xl md:text-5xl">Where the {product.shortName} booth works best</h2>
        <ul className="flex flex-col border-t border-border">
          {product.useCases.map((u) => (
            <li key={u} className="border-b border-border py-4 text-base">
              {u}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-6 lg:col-span-5 lg:col-start-8">
        <p className="eyebrow">Event types</p>
        <ul className="flex flex-col gap-4">
          {events.map((e) => (
            <li key={e.slug}>
              <Link href={`/rent#${e.slug}`} className="group flex flex-col gap-1 rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground">
                <span className="font-serif text-2xl">{e.name}</span>
                <span className="text-sm text-muted-foreground">{e.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
