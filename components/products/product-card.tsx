import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Product } from '@/types/product'
import { MediaFrame } from '@/components/site/media-frame'
import { ArrowBadge } from '@/components/site/cta'
import { productPath } from '@/data/products'
import { cn } from '@/lib/utils'

/** Card with a single rounded corner, arrow badge and "Discover booth" link. Heading text is "360 Booth", "Magazine Booth", etc. */
export function ProductCard({
  product,
  imgClass = 'aspect-[4/5]',
  sizes = '(min-width: 1024px) 35vw, (min-width: 768px) 50vw, 100vw',
  headingLevel = 'h3',
  href,
  note,
}: {
  product: Product
  imgClass?: string
  sizes?: string
  headingLevel?: 'h2' | 'h3'
  /** Overrides the destination (e.g. a city-specific product page). */
  href?: string
  /** Overrides the description (e.g. city-specific reasoning). */
  note?: string
}) {
  const Heading = headingLevel
  return (
    <Link href={href ?? productPath(product.slug)} className="group flex flex-col gap-7">
      <MediaFrame image={product.image} label={product.shortName} sizes={sizes} className={cn('rounded-tr-[4.5rem]', imgClass)} imgClassName="transition-transform duration-700 group-hover:scale-[1.03]">
        <ArrowBadge className="absolute bottom-5 right-5" />
      </MediaFrame>
      <div className="flex flex-col gap-5">
        <p className="eyebrow">{product.kicker}</p>
        <Heading className="font-serif text-4xl md:text-5xl">{product.name.replace(' Photo Booth', ' Booth')}</Heading>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{note ?? product.summary}</p>
        <span className="inline-flex items-center gap-7 self-start border-b border-current pb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em]">
          Discover booth
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
