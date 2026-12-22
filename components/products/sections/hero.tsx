import type { Product } from '@/types/product'
import { Breadcrumbs } from '@/components/site/breadcrumbs'
import { EnquiryLink } from '@/components/site/enquiry-link'
import { MediaFrame } from '@/components/site/media-frame'

export function ProductHero({ product }: { product: Product }) {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-8 md:px-8 lg:pt-12">
      <Breadcrumbs items={[{ name: 'Products', href: '/products' }, { name: product.name }]} />
      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="flex flex-col gap-6 lg:col-span-5 lg:pb-6">
          <p className="eyebrow">{product.kicker}</p>
          <h1 className="font-serif text-5xl leading-[1.02] text-balance md:text-7xl">{product.name}</h1>
          <p className="font-serif text-2xl italic text-olive-deep">{product.tagline}</p>
          <p className="text-base leading-relaxed text-muted-foreground">{product.summary}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <EnquiryLink intent="rent" product={product} location={`product-hero:${product.slug}`}>
              Rent this booth
            </EnquiryLink>
            <EnquiryLink intent="purchase" product={product} variant="outline" location={`product-hero:${product.slug}`}>
              Buy this booth
            </EnquiryLink>
          </div>
        </div>
        <MediaFrame image={product.image} label={product.name} sizes="(min-width: 1024px) 58vw, 100vw" priority showTag className="aspect-[4/5] rounded-2xl lg:col-span-7 lg:aspect-[5/4]" />
      </div>
    </section>
  )
}

export function ProductSubnav({ slug }: { slug: string }) {
  const links = [
    { href: '#overview', name: 'Overview' },
    { href: '#how-it-works', name: 'How it works' },
    { href: '#specifications', name: 'Specifications' },
    { href: '#rent', name: 'Rent' },
    { href: '#buy', name: 'Buy' },
    { href: '#faq', name: 'FAQ' },
  ]
  return (
    <nav aria-label={`${slug} page sections`} className="sticky top-20 z-30 mt-12 border-y border-border bg-background">
      <ul className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-5 md:px-8">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="block whitespace-nowrap py-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground">
              {l.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
