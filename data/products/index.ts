import type { Product, ProductSlug } from '@/types/product'
import { photoBooth360 } from './360-photo-booth'
import { aiPhotoBooth } from './ai-photo-booth'
import { dslrPhotoBooth } from './dslr-photo-booth'
import { magazinePhotoBooth } from './magazine-photo-booth'
import { vintagePhotoBooth } from './vintage-photo-booth'
import { instantPhotoBooth } from './instant-photo-booth'
import { mirrorPhotoBooth } from './mirror-photo-booth'
import { stripPhotoBooth } from './strip-photo-booth'
import { magnetPhotoBooth } from './magnet-photo-booth'

/** Display order across the site. */
export const products: Product[] = [
  photoBooth360,
  magazinePhotoBooth,
  mirrorPhotoBooth,
  vintagePhotoBooth,
  aiPhotoBooth,
  dslrPhotoBooth,
  instantPhotoBooth,
  stripPhotoBooth,
  magnetPhotoBooth,
]

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductOrThrow(slug: ProductSlug): Product {
  const product = getProduct(slug)
  if (!product) throw new Error(`Unknown product slug: ${slug}`)
  return product
}

export function productPath(slug: ProductSlug) {
  return `/${slug}`
}
