import type { Metadata } from 'next'
import { LocationsPage } from '@/components/pages/locations-page'
import { buildMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildMetadata({
  title: 'Photo Booth Services by City Across India',
  description: 'Photo booth rental and purchase enquiries in 15 Indian cities, from Delhi and Mumbai to Bengaluru, Hyderabad, Jaipur and Udaipur. Choose your city.',
  path: '/locations',
})

export default function Page() {
  return <LocationsPage />
}
