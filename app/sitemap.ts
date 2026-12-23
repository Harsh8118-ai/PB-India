import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/site-config'
import { products, productPath } from '@/data/products'
import { cities, cityPath } from '@/data/cities'
import { getPublishedPosts } from '@/data/blogs'

/**
 * Generated from the content data, so new products, cities and articles appear
 * automatically. `lastModified` is only set where a real date exists (blog posts).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ['/', '/products', '/rent', '/purchase', '/locations', '/blog', '/about', '/contact', '/faq', '/privacy-policy', '/terms-and-conditions']

  return [
    ...staticPaths.map((p) => ({ url: absoluteUrl(p) })),
    ...products.map((p) => ({ url: absoluteUrl(productPath(p.slug)) })),
    ...cities.map((c) => ({ url: absoluteUrl(cityPath(c.slug)) })),
    ...getPublishedPosts().map((post) => ({ url: absoluteUrl(`/blog/${post.slug}`), lastModified: post.updatedAt })),
  ]
}
