import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ProductSlug } from '@/types/product'
import { getProduct, productPath } from '@/data/products'
import { buildMetadata } from '@/lib/metadata'
import { ProductPage } from './product-page'

/** Metadata + page for a product route. Each route folder's page.tsx stays a few lines long. */
export function productMetadata(slug: ProductSlug): Metadata {
  const product = getProduct(slug)
  if (!product) return {}
  return buildMetadata({
    title: product.seo.title,
    description: product.seo.description,
    path: productPath(slug),
    image: product.image ?? undefined,
  })
}

export function ProductRoute({ slug }: { slug: ProductSlug }) {
  const product = getProduct(slug)
  if (!product) notFound()
  return <ProductPage product={product} />
}
