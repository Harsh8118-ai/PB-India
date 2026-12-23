import type { Metadata } from 'next'
import type { BlogPost } from '@/types/blog'
import type { City } from '@/types/city'
import type { Product, SiteImage } from '@/types/product'
import { cityPath } from '@/data/cities'
import { absoluteUrl, siteConfig } from './site-config'

interface BuildMetadataInput {
  /** Page title WITHOUT the brand suffix (the root layout template appends it). */
  title: string
  description: string
  /** Path beginning with "/" — used for the canonical URL. */
  path: string
  /** Page image for social sharing. Falls back to the default 1200×630 share image. */
  image?: Pick<SiteImage, 'src' | 'alt' | 'width' | 'height'>
  type?: 'website' | 'article'
  noindex?: boolean
  publishedTime?: string
  modifiedTime?: string
}

export function buildMetadata({ title, description, path, image, type = 'website', noindex = false, publishedTime, modifiedTime }: BuildMetadataInput): Metadata {
  const canonical = path === '/' ? '/' : path.replace(/\/+$/, '')
  const ogImage = image ?? { src: siteConfig.assets.ogImage, alt: `${siteConfig.name}: photo booth rentals and equipment in India`, width: 1200, height: 630 }
  const fullTitle = `${title} | ${siteConfig.name}`

  return {
    title,
    description,
    alternates: { canonical },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type,
      url: absoluteUrl(canonical),
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      title: fullTitle,
      description,
      images: [{ url: ogImage.src, alt: ogImage.alt, width: ogImage.width, height: ogImage.height }],
      ...(type === 'article' ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [{ url: ogImage.src, alt: ogImage.alt }],
    },
  }
}

/** Metadata for a product page, from the product's own SEO fields. */
export function productMetadata(product: Product): Metadata {
  return buildMetadata({
    title: product.seo.title,
    description: product.seo.description,
    path: `/${product.slug}`,
    image: product.image ?? undefined,
  })
}

/** Metadata for a city landing page, from the city's own SEO fields. */
export function cityMetadata(city: City): Metadata {
  return buildMetadata({
    title: city.seo.title,
    description: city.seo.description,
    path: cityPath(city.slug),
    image: city.image ?? undefined,
  })
}

/** Metadata for a blog article. */
export function articleMetadata(post: BlogPost): Metadata {
  return buildMetadata({
    title: post.seo.title,
    description: post.seo.description,
    path: `/blog/${post.slug}`,
    type: 'article',
    image: post.image,
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  })
}
