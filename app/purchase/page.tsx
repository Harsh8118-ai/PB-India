import type { Metadata } from 'next'
import { PurchasePage } from '@/components/pages/purchase-page'
import { buildMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildMetadata({
  title: 'Photo Booths for Sale in India',
  description: 'Explore photo booths for sale in India: nine formats with standard and optional configurations. Send a purchase enquiry to start your photo booth business.',
  path: '/purchase',
})

export default function Page() {
  return <PurchasePage />
}
