import type { Metadata } from 'next'
import { Rent } from '@/components/rent/rent'
import { JsonLd } from '@/components/seo/json-ld'
import { crumbs } from '@/lib/breadcrumbs'
import { buildMetadata } from '@/lib/metadata'
import { breadcrumbListSchema } from '@/lib/structured-data'

export const metadata: Metadata = buildMetadata({
  title: 'Photo Booth Rental in India for Weddings & Events',
  description: 'Rent a photo booth for weddings, corporate events and celebrations across India. Choose by occasion, see which formats suit it and send an enquiry.',
  path: '/rent',
})

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbListSchema(crumbs.rent)} />
      <Rent />
    </>
  )
}
