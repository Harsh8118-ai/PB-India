import Link from 'next/link'
import type { Product } from '@/types/product'
import { cities, cityPath } from '@/data/cities'
import { getProductOrThrow } from '@/data/products'
import { getPost } from '@/data/blogs'
import { ProductGrid } from '../product-grid'

export function ProductAvailability({ product }: { product: Product }) {
  return (
    <section className="bg-secondary/60">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-20">
        <div className="mb-8 flex flex-col gap-4">
          <p className="eyebrow">Locations</p>
          <h2 className="font-serif text-3xl md:text-4xl">{product.name} by city</h2>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">Open your city for local venue notes, planning advice and enquiry links covering every booth, including the {product.shortName}. Availability for your date is confirmed when you enquire.</p>
        </div>
        <ul className="flex flex-wrap gap-2">
          {cities.map((c) => (
            <li key={c.slug}>
              <Link href={cityPath(c.slug)} className="inline-flex rounded-full border border-border bg-background px-4 py-2 text-sm transition-colors hover:border-foreground">
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function ProductRelated({ product }: { product: Product }) {
  const related = product.related.map(getProductOrThrow)
  const posts = product.blogSlugs.map(getPost).filter((p): p is NonNullable<typeof p> => Boolean(p))
  return (
    <>
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <div className="mb-16 flex flex-col gap-6">
            <p className="eyebrow">Keep exploring</p>
            <h2 className="max-w-3xl font-serif text-5xl leading-[1.05] text-balance md:text-6xl">
              Related <em className="text-olive">booths</em>
            </h2>
          </div>
          <ProductGrid products={related} />
        </div>
      </section>
      {posts.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-20 md:px-8 lg:pt-24">
          <h2 className="mb-8 font-serif text-4xl">Guides worth reading</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="flex h-full flex-col gap-3 border border-border bg-card p-6 transition-colors hover:border-foreground">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-olive-deep">{post.category}</span>
                  <span className="font-serif text-2xl leading-snug">{post.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
