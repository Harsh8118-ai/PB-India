import { StartPhotoBoothBusiness } from '@/components/blogs/how-to-start-a-photo-booth-business-in-india/how-to-start-a-photo-booth-business-in-india'
import { JsonLd } from '@/components/seo/json-ld'
import { getPostOrThrow } from '@/data/blogs'
import { crumbs } from '@/lib/breadcrumbs'
import { articleMetadata } from '@/lib/metadata'
import { articleSchema, breadcrumbListSchema } from '@/lib/structured-data'

const post = getPostOrThrow('how-to-start-a-photo-booth-business-in-india')

export const metadata = articleMetadata(post)

export default function Page() {
  return (
    <>
      <JsonLd data={[articleSchema(post), breadcrumbListSchema(crumbs.article(post))]} />
      <StartPhotoBoothBusiness />
    </>
  )
}
