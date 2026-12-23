import type { BlogPost } from '@/types/blog'
import { images } from './images'
import { luxuryWeddingsContent } from './blog-content/luxury-weddings'
import { typesOfPhotoBoothsContent } from './blog-content/types-of-photo-booths'
import { rentalCostContent } from './blog-content/rental-cost'
import { corporateEventsContent } from './blog-content/corporate-events'
import { startBusinessContent } from './blog-content/start-business'

const AUTHOR = 'Indian Booths'

export const blogPosts: BlogPost[] = [
  {
    slug: 'best-photo-booth-ideas-for-luxury-weddings',
    title: 'Best Photo Booth Ideas for Luxury Weddings in India',
    excerpt: 'How to match a photo booth to each wedding function, from magazine covers and vintage cabins to mirrors and 360 video.',
    seo: {
      title: 'Luxury Wedding Photo Booth Ideas in India',
      description: 'Photo booth ideas for luxury Indian weddings: matching magazine, vintage, mirror, instant and 360 booths to each function, plus planning tips.',
    },
    category: 'Weddings',
    author: AUTHOR,
    publishedAt: '2026-12-13',
    updatedAt: '2026-12-13',
    readingMinutes: 7,
    image: images.galleryWedding,
    relatedProducts: ['magazine-photo-booth', 'vintage-photo-booth', 'mirror-photo-booth', '360-photo-booth'],
    relatedPosts: ['types-of-photo-booths', 'photo-booth-rental-cost-in-india'],
    published: true,
    content: luxuryWeddingsContent,
  },
  {
    slug: 'types-of-photo-booths',
    title: 'Different Types of Photo Booths: A Complete Guide',
    excerpt: 'Nine photo booth formats compared by output, footprint, throughput and personalisation, with advice on choosing one.',
    seo: {
      title: 'Types of Photo Booths: A Complete Guide',
      description: 'Compare nine photo booth types: magazine, vintage, instant, mirror, strip, magnet, 360, AI and DSLR. Learn how they differ and which suits your event.',
    },
    category: 'Guides',
    author: AUTHOR,
    publishedAt: '2026-12-13',
    updatedAt: '2026-12-13',
    readingMinutes: 7,
    image: images.intro,
    relatedProducts: ['magazine-photo-booth', 'instant-photo-booth', '360-photo-booth', 'mirror-photo-booth'],
    relatedPosts: ['best-photo-booth-ideas-for-luxury-weddings', 'how-to-choose-a-photo-booth-for-corporate-events'],
    published: true,
    content: typesOfPhotoBoothsContent,
  },
  {
    slug: 'photo-booth-rental-cost-in-india',
    title: 'How Much Does Photo Booth Rental Cost in India?',
    excerpt: 'The factors that shape photo booth rental pricing, how to compare quotes fairly, and what to ask before you book.',
    seo: {
      title: 'Photo Booth Rental Cost in India Explained',
      description: 'What affects photo booth rental pricing in India, how to compare quotes like for like, and the questions to ask before booking.',
    },
    category: 'Planning',
    author: AUTHOR,
    publishedAt: '2026-12-13',
    updatedAt: '2026-12-13',
    readingMinutes: 6,
    image: images.rental,
    relatedProducts: ['instant-photo-booth', '360-photo-booth', 'vintage-photo-booth'],
    relatedPosts: ['types-of-photo-booths', 'how-to-start-a-photo-booth-business-in-india'],
    published: true,
    content: rentalCostContent,
  },
  {
    slug: 'how-to-choose-a-photo-booth-for-corporate-events',
    title: 'How to Choose the Right Photo Booth for a Corporate Event',
    excerpt: 'Start with the goal, then match format, throughput, branding and logistics to the way your event actually runs.',
    seo: {
      title: 'Choosing a Photo Booth for a Corporate Event',
      description: 'A practical guide to choosing a corporate event photo booth in India: goals, formats, throughput, branding, consent and a planning checklist.',
    },
    category: 'Corporate',
    author: AUTHOR,
    publishedAt: '2026-12-13',
    updatedAt: '2026-12-13',
    readingMinutes: 6,
    image: images.galleryCorporate,
    relatedProducts: ['dslr-photo-booth', 'ai-photo-booth', '360-photo-booth', 'instant-photo-booth'],
    relatedPosts: ['types-of-photo-booths', 'photo-booth-rental-cost-in-india'],
    published: true,
    content: corporateEventsContent,
  },
  {
    slug: 'how-to-start-a-photo-booth-business-in-india',
    title: 'How to Start a Photo Booth Rental Business in India',
    excerpt: 'An introduction to the industry, choosing equipment, operations, pricing and marketing for a first-time photo booth entrepreneur.',
    seo: {
      title: 'How to Start a Photo Booth Business in India',
      description: 'Considering a photo booth rental business in India? Learn about the industry, choosing equipment, operations, pricing, marketing and the risks.',
    },
    category: 'Business',
    author: AUTHOR,
    publishedAt: '2026-12-13',
    updatedAt: '2026-12-13',
    readingMinutes: 7,
    image: images.purchase,
    relatedProducts: ['instant-photo-booth', 'strip-photo-booth', '360-photo-booth', 'magnet-photo-booth'],
    relatedPosts: ['photo-booth-rental-cost-in-india', 'types-of-photo-booths'],
    published: true,
    content: startBusinessContent,
  },
]

export function getPublishedPosts(): BlogPost[] {
  return blogPosts.filter((b) => b.published).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((b) => b.slug === slug && b.published)
}

export function getPostOrThrow(slug: string): BlogPost {
  const post = getPost(slug)
  if (!post) throw new Error(`Unknown blog post slug: ${slug}`)
  return post
}
