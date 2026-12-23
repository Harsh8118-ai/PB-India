import type { Metadata } from 'next'
import { Enquire } from '@/components/enquire/enquire'
import { JsonLd } from '@/components/seo/json-ld'
import { crumbs } from '@/lib/breadcrumbs'
import { buildMetadata } from '@/lib/metadata'
import { breadcrumbListSchema } from '@/lib/structured-data'

export const metadata: Metadata = buildMetadata({
  title: 'Rent or Buy a Photo Booth: Contact Us',
  description: 'Send an enquiry to rent or buy a photo booth anywhere in India. Share your event, city and preferred booth and continue on WhatsApp.',
  path: '/contact',
})

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbListSchema(crumbs.contact)} />
      <Enquire />
    </>
  )
}
