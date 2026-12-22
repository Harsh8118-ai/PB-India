import type { Product, SpecStatus } from '@/types/product'
import { cn } from '@/lib/utils'

function StatusBadge({ status }: { status: SpecStatus }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em]',
        status === 'standard' ? 'bg-olive-soft text-foreground' : 'border border-foreground/40 text-foreground',
      )}
    >
      {status === 'standard' ? 'Standard' : 'Optional'}
    </span>
  )
}

export function ProductSpecifications({ product }: { product: Product }) {
  return (
    <section id="specifications" className="mx-auto max-w-7xl scroll-mt-36 px-5 py-20 md:px-8 lg:py-24">
      <div className="mb-10 grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <p className="eyebrow">Specifications</p>
          <h2 className="font-serif text-4xl md:text-5xl">{product.name} in detail</h2>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-6 lg:col-start-7">
          <p className="text-sm leading-relaxed text-muted-foreground">
            These are proposed specifications for the standard configuration. Exact hardware, dimensions, speeds and capacities are confirmed in your quote, and are not guaranteed by this page.
          </p>
          <p className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <StatusBadge status="standard" /> part of the base configuration
            <StatusBadge status="optional" /> available as an add-on or upgrade
          </p>
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {product.specGroups.map((group) => (
          <section key={group.id} aria-labelledby={`spec-${group.id}`} className="rounded-2xl border border-border bg-card p-6 md:p-8">
            <h3 id={`spec-${group.id}`} className="mb-5 font-serif text-2xl">
              {group.title}
            </h3>
            <dl className="divide-y divide-border">
              {group.items.map((item) => (
                <div key={item.label} className="flex flex-col gap-1.5 py-4 first:pt-0 last:pb-0">
                  <dt className="flex items-center justify-between gap-3 text-sm font-medium">
                    {item.label}
                    <StatusBadge status={item.status} />
                  </dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </section>
  )
}
