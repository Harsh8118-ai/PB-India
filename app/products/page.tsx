import type { Metadata } from 'next'
import { ProductsLanding } from '@/components/products-landing/products-landing'
import { JsonLd } from '@/components/seo/json-ld'
import { crumbs } from '@/lib/breadcrumbs'
import { buildMetadata } from '@/lib/metadata'
import { breadcrumbListSchema } from '@/lib/structured-data'

export const metadata: Metadata = buildMetadata({
  title: 'Compare Nine Photo Booth Formats to Rent or Buy',
  description: 'Compare magazine, vintage, instant, mirror, strip, magnet, 360, AI and DSLR photo booths. See what each produces and enquire to rent or buy in India.',
  path: '/products',
})

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbListSchema(crumbs.products)} />
      <ProductsLanding />
    </>
  )
}
