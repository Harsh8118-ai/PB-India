import type { Product } from '@/types/product'
import { ProductCard } from './product-card'

/**
 * Asymmetric editorial grid. The asymmetry comes from three things working
 * together: uneven column widths (1.7fr / 1fr / 1.35fr), staggered top offsets
 * and alternating image aspect ratios. Below `lg` it collapses to a clean
 * one- or two-column grid.
 */
/** Rendered column widths at >=1280px are 487 / 287 / 387px; below that they scale with the viewport. */
const columnSizes = [
  '(min-width: 1280px) 487px, (min-width: 1024px) 38vw, (min-width: 768px) 50vw, 100vw',
  '(min-width: 1280px) 287px, (min-width: 1024px) 23vw, (min-width: 768px) 50vw, 100vw',
  '(min-width: 1280px) 387px, (min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw',
]

const layouts = [
  { wrap: '', img: 'aspect-[4/5]' },
  { wrap: 'lg:mt-24', img: 'aspect-[3/4]' },
  { wrap: 'lg:mt-9', img: 'aspect-[4/5]' },
  { wrap: 'lg:mt-4', img: 'aspect-[4/5]' },
  { wrap: 'lg:mt-28', img: 'aspect-[3/4]' },
  { wrap: 'lg:mt-12', img: 'aspect-[4/5]' },
  { wrap: 'lg:mt-2', img: 'aspect-[4/5]' },
  { wrap: 'lg:mt-20', img: 'aspect-[3/4]' },
  { wrap: 'lg:mt-7', img: 'aspect-[4/5]' },
]

export function ProductGrid({ products, headingLevel = 'h3', hrefFor, noteFor }: { products: Product[]; headingLevel?: 'h2' | 'h3'; hrefFor?: (p: Product) => string; noteFor?: (p: Product) => string }) {
  return (
    <ul className="grid gap-x-7 gap-y-16 md:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1.35fr] lg:gap-y-24">
      {products.map((p, i) => {
        const layout = layouts[i % layouts.length]
        return (
          <li key={p.slug} className={layout.wrap}>
            <ProductCard product={p} imgClass={layout.img} sizes={columnSizes[i % 3]} headingLevel={headingLevel} href={hrefFor?.(p)} note={noteFor?.(p)} />
          </li>
        )
      })}
    </ul>
  )
}
