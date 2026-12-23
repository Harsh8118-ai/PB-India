import type { Metadata } from 'next'
import { About } from '@/components/about/about'
import { JsonLd } from '@/components/seo/json-ld'
import { crumbs } from '@/lib/breadcrumbs'
import { buildMetadata } from '@/lib/metadata'
import { breadcrumbListSchema } from '@/lib/structured-data'

export const metadata: Metadata = buildMetadata({
  title: 'About Indian Booths',
  description: 'Indian Booths is a photo booth discovery, rental and equipment platform for India, based in Delhi NCR. See what we do and how we help you choose.',
  path: '/about',
})

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbListSchema(crumbs.about)} />
      <About />
    </>
  )
}
