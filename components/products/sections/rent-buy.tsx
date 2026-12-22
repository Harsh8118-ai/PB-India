import type { Product } from '@/types/product'
import { EnquiryLink } from '@/components/site/enquiry-link'

function Checklist({ title, items, tone }: { title: string; items: string[]; tone: 'dark' | 'light' }) {
  return (
    <div>
      <h3 className={`mb-3 text-xs font-semibold uppercase tracking-[0.18em] ${tone === 'dark' ? 'text-olive-soft' : 'text-olive-deep'}`}>{title}</h3>
      <ul className="flex flex-col gap-2 text-sm leading-relaxed">
        {items.map((i) => (
          <li key={i} className="flex gap-3">
            <span aria-hidden="true" className={tone === 'dark' ? 'text-olive-soft' : 'text-olive-deep'}>
              —
            </span>
            {i}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ProductRentBuy({ product }: { product: Product }) {
  return (
    <section className="px-5 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
        <article id="rent" className="flex scroll-mt-36 flex-col gap-8 rounded-2xl bg-foreground p-8 text-background md:p-12">
          <div className="flex flex-col gap-4">
            <p className="eyebrow on-dark">Rent</p>
            <h2 className="font-serif text-4xl text-balance">Rent the {product.name} for your event</h2>
            <p className="text-sm leading-relaxed text-background/75">Proposed rental inclusions. Final terms are confirmed in your quote.</p>
          </div>
          <Checklist title="Included as standard" items={product.rentalInclusions.standard} tone="dark" />
          <Checklist title="Optional extras" items={product.rentalInclusions.optional} tone="dark" />
          <EnquiryLink intent="rent" product={product} variant="light" className="self-start" location={`product-rent:${product.slug}`}>
            Send a rental enquiry
          </EnquiryLink>
        </article>
        <article id="buy" className="flex scroll-mt-36 flex-col gap-8 rounded-2xl bg-olive-soft p-8 md:p-12">
          <div className="flex flex-col gap-4">
            <p className="eyebrow">Buy</p>
            <h2 className="font-serif text-4xl text-balance">Own a {product.name}</h2>
            <p className="text-sm leading-relaxed text-foreground/70">Proposed purchase configuration. Final configuration and pricing are confirmed in your quote.</p>
          </div>
          <Checklist title="Standard configuration" items={product.purchaseConfiguration.standard} tone="light" />
          <Checklist title="Optional upgrades" items={product.purchaseConfiguration.optional} tone="light" />
          <EnquiryLink intent="purchase" product={product} variant="purchase" className="self-start" location={`product-buy:${product.slug}`}>
            Request purchase information
          </EnquiryLink>
        </article>
      </div>
    </section>
  )
}
