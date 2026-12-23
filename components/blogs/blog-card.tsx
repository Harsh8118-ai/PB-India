import Link from 'next/link'
import type { BlogPost } from '@/types/blog'
import { MediaFrame } from '@/components/site/media-frame'
import { formatDate } from '@/lib/utils'

export function BlogCard({ post, headingLevel = 'h2' }: { post: BlogPost; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel
  return (
    <article className="group relative flex flex-col gap-5">
      <MediaFrame image={post.image} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[16/10] rounded-tr-[4.5rem]" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
      <div className="flex flex-col gap-3">
        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-olive-deep">
          {post.category}
          <span aria-hidden="true" className="h-px w-6 bg-current" />
          <span className="font-normal normal-case tracking-normal text-muted-foreground">{post.readingMinutes} min read</span>
        </p>
        <Heading className="font-serif text-3xl leading-tight text-balance">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </Heading>
        <p className="text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <p className="text-xs text-muted-foreground">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </p>
      </div>
    </article>
  )
}
