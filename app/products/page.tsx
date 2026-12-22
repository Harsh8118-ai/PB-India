import type { Metadata } from 'next'
import { ProductsPage } from '@/components/products/products-page'
import { buildMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildMetadata({
  title: 'Compare Nine Photo Booth Formats to Rent or Buy',
  description: 'Compare magazine, vintage, instant, mirror, strip, magnet, 360, AI and DSLR photo booths. See what each produces and enquire to rent or buy in India.',
  path: '/products',
})

export default function Page() {
  return <ProductsPage />
}
