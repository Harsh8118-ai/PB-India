import type { Metadata } from 'next'
import { Home } from '@/components/home/home'
import { buildMetadata } from '@/lib/metadata'
import { JsonLd } from '@/components/seo/json-ld'
import { homeServiceSchema } from '@/lib/structured-data'

export const metadata: Metadata = {
  ...buildMetadata({
    title: 'Photo Booth Rental & Equipment in India',
    description: 'Premium photo booth rentals across India for corporate events, brand activations and luxury weddings. Explore experiences, equipment and request a quote.',
    path: '/',
  }),
  title: { absolute: 'Indian Booths | Photo Booth Rental & Equipment in India' },
}

export default function Page() {
  return (
    <>
      <JsonLd data={homeServiceSchema()} />
      <Home />
    </>
  )
}
