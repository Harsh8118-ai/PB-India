import Link from 'next/link'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { EnquiryLink } from '@/components/site/enquiry-link'
import { MediaFrame } from '@/components/site/media-frame'
import { products, productPath } from '@/data/products'
import { pricingPath } from '@/lib/pricing'
import { getWhatsAppNumber } from '@/lib/site-config'
import type { Product, ProductSlug } from '@/types/product'

const featured: { slug: ProductSlug; fit: string }[] = [
  { slug: 'magazine-photo-booth', fit: 'Receptions · Galas · Brand launches' },
  { slug: 'mirror-photo-booth', fit: 'Weddings · Hospitality · Private events' },
  { slug: 'vintage-photo-booth', fit: 'Classic settings · Weddings · Celebrations' },
  { slug: 'instant-photo-booth', fit: 'Engagements · Corporate events · Keepsakes' },
]

function BoothActions({ product, compact = false }: { product: Product; compact?: boolean }) {
  return (
    <div className={`mt-auto gap-1 px-3 pb-3 pt-1 sm:px-4 sm:pb-4 ${compact ? "grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" : "flex flex-col"}`}>
      <EnquiryLink
        intent="rent"
        product={product}
        location="home-catalogue"
        size="sm"
        arrow={false}
        className="min-h-11 w-full gap-1.5 rounded-md px-2 text-[13px] font-semibold normal-case leading-tight tracking-normal"
      >
        <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
        {getWhatsAppNumber() ? "WhatsApp quote" : "Get quote"}<span className="sr-only"> for {product.name}</span>
      </EnquiryLink>
      <Link
        href={pricingPath({ booth: product.slug })}
        prefetch={false}
        className="inline-flex min-h-11 items-center justify-center gap-1.5 text-[13px] font-semibold text-olive-deep underline decoration-olive-deep/50 underline-offset-4 hover:decoration-current"
        data-track="pricing_click"
        data-track-location="home-catalogue"
        data-track-booth={product.slug}
        data-track-intent="rent"
      >
        Check pricing<span className="sr-only"> for {product.name}</span>
        <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
      </Link>
    </div>
  )
}

/** Featured cards stay editorial. The remaining catalogue remains crawlable and
 * automatically includes every new product, without adding more image requests. */
export function HomeCatalogue() {
  const flagships = featured.flatMap(({ slug, fit }) => {
    const product = products.find((item) => item.slug === slug)
    return product ? [{ product, fit }] : []
  })
  const moreProducts = products.filter((p) => !featured.some((item) => item.slug === p.slug))

  return (
    <>
      <ul className="grid grid-cols-1 gap-3 min-[375px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {flagships.map(({ product, fit }) => (
          <li key={product.slug} className="min-w-0">
            <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card">
              <Link
                href={productPath(product.slug)}
                prefetch={false}
                className="group flex flex-1 flex-col focus-visible:outline-offset-[-3px]"
                data-track="product_card_click"
                data-track-location="home-flagship"
                data-track-booth={product.slug}
              >
                {product.image ? (
                  <MediaFrame
                    image={product.image}
                    sizes="(min-width: 1280px) 290px, (min-width: 1024px) 24vw, (min-width: 375px) calc(50vw - 22px), calc(100vw - 32px)"
                    showTag
                    className="aspect-[4/3] rounded-tr-[1.75rem] md:aspect-[4/5] md:rounded-tr-[3rem]"
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.025]"
                  />
                ) : (
                  <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-tr-[1.75rem] bg-olive-soft p-3 text-center md:aspect-[4/5] md:rounded-tr-[3rem]">
                    <span className="font-serif text-2xl leading-tight md:text-4xl">{product.shortName}</span>
                    <span className="text-xs font-medium text-olive-deep">{product.kicker}</span>
                  </div>
                )}
                <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
                  <h3 className="font-sans text-lg font-semibold leading-snug tracking-tight group-hover:text-olive-deep sm:text-xl">{product.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{product.summary}</p>
                  <p className="mt-auto text-xs font-medium leading-relaxed text-olive-deep">{fit}</p>
                </div>
              </Link>
              <BoothActions product={product} />
            </article>
          </li>
        ))}
      </ul>

      {moreProducts.length > 0 && (
        <div className="mt-7 flex flex-col gap-3 md:mt-10 md:gap-5">
          <h3 className="font-sans text-xl font-semibold tracking-tight md:font-serif md:text-3xl md:font-normal">More photo booth experiences</h3>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {moreProducts.map((product) => (
              <li key={product.slug} className="min-w-0">
                <article className="flex h-full flex-col rounded-lg border border-border bg-background">
                  <Link
                    href={productPath(product.slug)}
                    prefetch={false}
                    className="group flex flex-1 flex-col gap-2 px-4 pb-2 pt-4"
                    data-track="product_card_click"
                    data-track-location="home-collection"
                    data-track-booth={product.slug}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-sans text-lg font-semibold leading-snug tracking-tight group-hover:text-olive-deep">{product.name}</h4>
                      <ArrowUpRight className="mt-1 size-4 shrink-0 text-olive-deep" aria-hidden="true" />
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{product.summary}</p>
                  </Link>
                  <BoothActions product={product} compact />
                </article>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
