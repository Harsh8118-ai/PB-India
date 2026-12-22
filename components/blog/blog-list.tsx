import { PageHero } from '@/components/pages/page-hero'
import { BlogCard } from './blog-card'
import { FinalCta } from '@/components/site/final-cta'
import { IllustrationNote } from '@/components/site/media-frame'
import { getPublishedPosts } from '@/data/blogs'

export function BlogList() {
  const posts = getPublishedPosts()
  return (
    <>
      <PageHero
        eyebrow="The Indian Booths blog"
        title={
          <>
            Guides for choosing, planning and <em className="text-olive">running photo booths</em>
          </>
        }
        intro="Practical, plain-spoken guides for hosts, planners and entrepreneurs. Written by the Indian Booths editorial team."
        crumbs={[{ name: 'Blog' }]}
      />
      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 lg:pb-24">
        <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <BlogCard post={post} />
            </li>
          ))}
        </ul>
        <IllustrationNote className="mt-10 max-w-2xl" />
      </section>
      <FinalCta />
    </>
  )
}
