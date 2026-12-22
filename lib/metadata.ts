import type { Metadata } from 'next'
import type { SiteImage } from '@/types/product'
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
