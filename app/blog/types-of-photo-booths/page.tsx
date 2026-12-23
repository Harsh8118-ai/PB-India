import { TypesOfPhotoBooths } from '@/components/blogs/types-of-photo-booths/types-of-photo-booths'
import { JsonLd } from '@/components/seo/json-ld'
import { getPostOrThrow } from '@/data/blogs'
import { crumbs } from '@/lib/breadcrumbs'
import { articleMetadata } from '@/lib/metadata'
import { articleSchema, breadcrumbListSchema } from '@/lib/structured-data'

const post = getPostOrThrow('types-of-photo-booths')

export const metadata = articleMetadata(post)

export default function Page() {
  return (
    <>
      <JsonLd data={[articleSchema(post), breadcrumbListSchema(crumbs.article(post))]} />
      <TypesOfPhotoBooths />
    </>
  )
}
