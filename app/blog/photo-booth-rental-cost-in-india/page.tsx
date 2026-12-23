import { PhotoBoothRentalCost } from '@/components/blogs/photo-booth-rental-cost-in-india/photo-booth-rental-cost-in-india'
import { JsonLd } from '@/components/seo/json-ld'
import { getPostOrThrow } from '@/data/blogs'
import { crumbs } from '@/lib/breadcrumbs'
import { articleMetadata } from '@/lib/metadata'
import { articleSchema, breadcrumbListSchema } from '@/lib/structured-data'

const post = getPostOrThrow('photo-booth-rental-cost-in-india')

export const metadata = articleMetadata(post)

export default function Page() {
  return (
    <>
      <JsonLd data={[articleSchema(post), breadcrumbListSchema(crumbs.article(post))]} />
      <PhotoBoothRentalCost />
    </>
  )
}
