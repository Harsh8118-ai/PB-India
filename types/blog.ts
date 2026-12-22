import type { ProductSlug, SiteImage } from './product'

export type InlineNode = string | { href: string; text: string }

export type BlogBlock =
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; content: InlineNode[] }
  | { type: 'ul'; items: InlineNode[][] }
  | { type: 'ol'; items: InlineNode[][] }
  | { type: 'callout'; title: string; content: InlineNode[] }

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  seo: { title: string; description: string }
  category: string
  /** Always "Indian Booths" for now. */
  author: string
  /** ISO dates (YYYY-MM-DD). */
  publishedAt: string
  updatedAt: string
  readingMinutes: number
  image: SiteImage
  relatedProducts: ProductSlug[]
  relatedPosts: string[]
  published: boolean
  content: BlogBlock[]
}
