import { MagazinePhotoBooth } from '@/components/magazine-photo-booth/magazine-photo-booth'
import { JsonLd } from '@/components/seo/json-ld'
import { getProductOrThrow } from '@/data/products'
import { crumbs } from '@/lib/breadcrumbs'
import { productMetadata } from '@/lib/metadata'
import { breadcrumbListSchema, productServiceSchema } from '@/lib/structured-data'

const product = getProductOrThrow('magazine-photo-booth')

export const metadata = productMetadata(product)

export default function Page() {
  return (
    <>
      <JsonLd data={[productServiceSchema(product), breadcrumbListSchema(crumbs.product(product))]} />
      <MagazinePhotoBooth />
    </>
  )
}
