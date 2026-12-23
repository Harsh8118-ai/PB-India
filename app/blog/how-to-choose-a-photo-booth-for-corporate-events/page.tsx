import { CorporateEventPhotoBooth } from '@/components/blogs/how-to-choose-a-photo-booth-for-corporate-events/how-to-choose-a-photo-booth-for-corporate-events'
import { JsonLd } from '@/components/seo/json-ld'
import { getPostOrThrow } from '@/data/blogs'
import { crumbs } from '@/lib/breadcrumbs'
import { articleMetadata } from '@/lib/metadata'
import { articleSchema, breadcrumbListSchema } from '@/lib/structured-data'

const post = getPostOrThrow('how-to-choose-a-photo-booth-for-corporate-events')

export const metadata = articleMetadata(post)

export default function Page() {
  return (
    <>
      <JsonLd data={[articleSchema(post), breadcrumbListSchema(crumbs.article(post))]} />
      <CorporateEventPhotoBooth />
    </>
  )
}
