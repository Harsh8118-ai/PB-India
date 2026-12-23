import type { Metadata } from 'next'
import { Blog } from '@/components/blog/blog'
import { JsonLd } from '@/components/seo/json-ld'
import { crumbs } from '@/lib/breadcrumbs'
import { buildMetadata } from '@/lib/metadata'
import { breadcrumbListSchema } from '@/lib/structured-data'

export const metadata: Metadata = buildMetadata({
  title: 'Photo Booth Guides & Planning Advice',
  description: 'Guides on choosing photo booths for weddings and corporate events, understanding rental pricing and starting a photo booth business in India.',
  path: '/blog',
})

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbListSchema(crumbs.blog)} />
      <Blog />
    </>
  )
}
