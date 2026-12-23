import Link from 'next/link'
import type { BlogPost } from '@/types/blog'
import { BlogCard } from '@/components/blogs/blog-card'
import { BlogContent } from '@/components/blogs/blog-content'
import { Breadcrumbs } from '@/components/site/breadcrumbs'
import { EnquiryLink } from '@/components/site/enquiry-link'
import { FinalCta } from '@/components/site/final-cta'
import { MediaFrame } from '@/components/site/media-frame'
import { getPost, getPostOrThrow } from '@/data/blogs'
import { getProductOrThrow, productPath } from '@/data/products'
import { crumbs } from '@/lib/breadcrumbs'
import { formatDate } from '@/lib/utils'

const SLUG = 'how-to-choose-a-photo-booth-for-corporate-events'

/**
 * Article: How to Choose the Right Photo Booth for a Corporate Event
 *
 * Hero, body, sidebar, related articles and CTA are static Server Component code
 * in this file. The article text itself stays in the centralised content source
 * (`data/blog-content`), rendered with the shared `BlogContent`. The in-page
 * contents list is plain anchor links, so no client files are needed.
 * Article metadata and JSON-LD live in this article's route file.
 */
export function CorporateEventPhotoBooth() {
  const post = getPostOrThrow(SLUG)
  const toc = post.content.filter((b): b is Extract<typeof b, { type: 'h2' }> => b.type === 'h2')
  const related = post.relatedPosts.map(getPost).filter((p): p is BlogPost => Boolean(p))
  const products = post.relatedProducts.map(getProductOrThrow)

  return (
    <>
      <article>
        {/* Article hero */}
        <header className="mx-auto max-w-7xl px-5 pt-8 md:px-8 lg:pt-12">
          <Breadcrumbs items={crumbs.article(post)} />
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-9">
              <p className="eyebrow">{post.category}</p>
              <h1 className="font-serif text-4xl leading-[1.08] text-balance md:text-6xl">{post.title}</h1>
              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span>By {post.author}</span>
                <span aria-hidden="true">·</span>
                <span>
                  Published <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </span>
                {post.updatedAt !== post.publishedAt && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
                    </span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>{post.readingMinutes} min read</span>
              </p>
            </div>
          </div>
          <MediaFrame image={post.image} sizes="(min-width: 1280px) 1200px, 100vw" priority showTag className="mt-10 aspect-[16/8] rounded-tl-[6rem]" />
        </header>

        {/* Body and sidebar */}
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-12 lg:py-20">
          <div className="max-w-3xl lg:col-span-8">
            <BlogContent blocks={post.content} />
          </div>
          <aside className="flex flex-col gap-8 lg:col-span-4 lg:pl-6">
            <div className="flex flex-col gap-8 lg:sticky lg:top-28">
              {toc.length > 0 && (
                <nav aria-label="In this article" className="flex flex-col gap-4">
                  <h2 className="eyebrow">In this article</h2>
                  <ol className="flex flex-col border-l border-border pl-4 text-sm">
                    {toc.map((t) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`} className="inline-flex min-h-8 items-center text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                          {t.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
              <div className="flex flex-col gap-4 rounded-2xl bg-card p-6">
                <h2 className="eyebrow">Related booths</h2>
                <ul className="flex flex-col text-sm">
                  {products.map((p) => (
                    <li key={p.slug}>
                      <Link href={productPath(p.slug)} className="inline-flex min-h-8 items-center text-olive-deep underline-offset-4 hover:underline">
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-4 rounded-2xl bg-foreground p-6 text-background">
                <h2 className="font-serif text-2xl leading-snug">Planning an event?</h2>
                <p className="text-sm leading-relaxed text-background/75">Tell us your date, city and what you have in mind.</p>
                <EnquiryLink intent="rent" variant="light" size="sm" className="self-start" location={`blog-sidebar:${post.slug}`}>
                  Start an enquiry
                </EnquiryLink>
              </div>
            </div>
          </aside>
        </div>
      </article>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="bg-secondary/60">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-20">
            <h2 className="mb-10 font-serif text-4xl">Keep reading</h2>
            <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <BlogCard post={r} headingLevel="h3" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <FinalCta location={`blog-final:${post.slug}`} />
    </>
  )
}
