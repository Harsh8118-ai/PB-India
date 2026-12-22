import type { Metadata } from 'next'
import { BlogList } from '@/components/blog/blog-list'
import { buildMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildMetadata({
  title: 'Photo Booth Guides & Planning Advice',
  description: 'Guides on choosing photo booths for weddings and corporate events, understanding rental pricing and starting a photo booth business in India.',
  path: '/blog',
})

export default function Page() {
  return <BlogList />
}
