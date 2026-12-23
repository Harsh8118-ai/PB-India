import type { BlogPost } from '@/types/blog'
import type { City } from '@/types/city'
import type { Product } from '@/types/product'
import type { Crumb } from './structured-data'

/**
 * Single source for each page's breadcrumb trail (without the leading "Home").
 * The route file feeds it to the BreadcrumbList JSON-LD and the page component
 * feeds the same value to the visible <Breadcrumbs>, so the two always match.
 */
export const crumbs = {
  products: [{ name: 'Products' }] as Crumb[],
  rent: [{ name: 'Rent' }] as Crumb[],
  purchase: [{ name: 'Buy' }] as Crumb[],
  locations: [{ name: 'Locations' }] as Crumb[],
  contact: [{ name: 'Contact' }] as Crumb[],
  about: [{ name: 'About' }] as Crumb[],
  faq: [{ name: 'FAQ' }] as Crumb[],
  blog: [{ name: 'Blog' }] as Crumb[],
  privacy: [{ name: 'Privacy policy' }] as Crumb[],
  terms: [{ name: 'Terms and conditions' }] as Crumb[],
  product: (product: Product): Crumb[] => [{ name: 'Products', href: '/products' }, { name: product.name }],
  city: (city: City): Crumb[] => [{ name: 'Locations', href: '/locations' }, { name: city.name }],
  article: (post: BlogPost): Crumb[] => [{ name: 'Blog', href: '/blog' }, { name: post.title }],
}
