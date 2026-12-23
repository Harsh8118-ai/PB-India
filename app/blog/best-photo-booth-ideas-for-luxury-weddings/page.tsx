import { LuxuryWeddingPhotoBoothIdeas } from '@/components/blogs/best-photo-booth-ideas-for-luxury-weddings/best-photo-booth-ideas-for-luxury-weddings'
import { JsonLd } from '@/components/seo/json-ld'
import { getPostOrThrow } from '@/data/blogs'
import { crumbs } from '@/lib/breadcrumbs'
import { articleMetadata } from '@/lib/metadata'
import { articleSchema, breadcrumbListSchema } from '@/lib/structured-data'

const post = getPostOrThrow('best-photo-booth-ideas-for-luxury-weddings')

export const metadata = articleMetadata(post)

export default function Page() {
  return (
    <>
      <JsonLd data={[articleSchema(post), breadcrumbListSchema(crumbs.article(post))]} />
      <LuxuryWeddingPhotoBoothIdeas />
    </>
  )
}
