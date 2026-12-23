import type { Metadata } from 'next'
import { Purchase } from '@/components/purchase/purchase'
import { JsonLd } from '@/components/seo/json-ld'
import { crumbs } from '@/lib/breadcrumbs'
import { buildMetadata } from '@/lib/metadata'
import { breadcrumbListSchema } from '@/lib/structured-data'

export const metadata: Metadata = buildMetadata({
  title: 'Photo Booths for Sale in India',
  description: 'Explore photo booths for sale in India: nine formats with standard and optional configurations. Send a purchase enquiry to start your photo booth business.',
  path: '/purchase',
})

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbListSchema(crumbs.purchase)} />
      <Purchase />
    </>
  )
}
