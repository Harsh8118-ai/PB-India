import type { BlogPost } from '@/types/blog'
import type { City } from '@/types/city'
import type { Product } from '@/types/product'
import { cityPath } from '@/data/cities'
import { absoluteUrl, getContactEmail, getSocialLinks, getTelUrl, siteConfig } from './site-config'

export type JsonLdObject = Record<string, unknown>

// Local assets and approved Cloudinary URLs both resolve correctly in JSON-LD.
function imageUrl(src: string): string {
  return src.startsWith('https://') ? src : absoluteUrl(src)
}

export function organizationSchema(): JsonLdObject {
  const email = getContactEmail()
  const sameAs = getSocialLinks().map((s) => s.url)
  const telephone = getTelUrl()?.replace(/^tel:/, '')
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.assets.logo),
    description: siteConfig.description,
    ...(email ? { email } : {}),
    ...(telephone ? { telephone } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  }
}

export function websiteSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: siteConfig.language,
    publisher: { '@id': `${siteConfig.url}/#organization` },
  }
}

export interface Crumb {
  name: string
  href?: string
}

function breadcrumbSchema(items: Crumb[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  }
}

/** BreadcrumbList for a page. "Home" is prepended, exactly as the visible <Breadcrumbs> does. */
export function breadcrumbListSchema(items: Crumb[]): JsonLdObject {
  return breadcrumbSchema([{ name: 'Home', href: '/' }, ...items])
}

export function articleSchema(post: BlogPost): JsonLdObject {
  const url = absoluteUrl(`/blog/${post.slug}`)
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: post.title,
    description: post.seo.description,
    image: [imageUrl(post.image.src)],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { '@type': 'Organization', name: post.author, url: siteConfig.url },
    publisher: { '@id': `${siteConfig.url}/#organization` },
    inLanguage: siteConfig.language,
  }
}

const SERVICE_TYPE = 'Photo booth rental and sales'

/** Describe the homepage service without inventing prices, ratings or offices. */
export function homeServiceSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${siteConfig.url}/#service`,
    name: 'Indian Booths photo booth rentals and equipment',
    description: siteConfig.description,
    serviceType: SERVICE_TYPE,
    url: siteConfig.url,
    areaServed: { '@type': 'Country', name: 'India' },
    provider: { '@id': `${siteConfig.url}/#organization` },
  }
}

/** Service for a product page. Describes the offering without claiming prices, ratings or availability. */
export function productServiceSchema(product: Product): JsonLdObject {
  const url = absoluteUrl(`/${product.slug}`)
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: `${product.name} rental and purchase`,
    description: product.seo.description,
    serviceType: SERVICE_TYPE,
    url,
    ...(product.image ? { image: imageUrl(product.image.src) } : {}),
    areaServed: { '@type': 'Country', name: 'India' },
    provider: { '@id': `${siteConfig.url}/#organization` },
  }
}

/** Service for a city landing page. */
export function cityServiceSchema(city: City): JsonLdObject {
  const url = absoluteUrl(cityPath(city.slug))
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: `Photo booth rental and purchase in ${city.name}`,
    description: city.seo.description,
    serviceType: SERVICE_TYPE,
    url,
    ...(city.image ? { image: imageUrl(city.image.src) } : {}),
    areaServed: { '@type': 'City', name: city.name, containedInPlace: { '@type': 'AdministrativeArea', name: city.state } },
    provider: { '@id': `${siteConfig.url}/#organization` },
  }
}
