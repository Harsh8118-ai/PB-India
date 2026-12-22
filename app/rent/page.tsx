import type { Metadata } from 'next'
import { RentPage } from '@/components/pages/rent-page'
import { buildMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildMetadata({
  title: 'Photo Booth Rental in India for Weddings & Events',
  description: 'Rent a photo booth for weddings, corporate events and celebrations across India. Choose by occasion, see which formats suit it and send an enquiry.',
  path: '/rent',
})

export default function Page() {
  return <RentPage />
}
