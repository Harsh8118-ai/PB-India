import type { Metadata } from 'next'
import { Locations } from '@/components/locations/locations'
import { JsonLd } from '@/components/seo/json-ld'
import { crumbs } from '@/lib/breadcrumbs'
import { buildMetadata } from '@/lib/metadata'
import { breadcrumbListSchema } from '@/lib/structured-data'

export const metadata: Metadata = buildMetadata({
  title: 'Photo Booth Services by City Across India',
  description: 'Photo booth rental and purchase enquiries across Delhi NCR and Indian event destinations. Choose your city to explore experiences and request a quote.',
  path: '/locations',
})

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbListSchema(crumbs.locations)} />
      <Locations />
    </>
  )
}
