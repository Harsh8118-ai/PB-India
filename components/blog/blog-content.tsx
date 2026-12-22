import Link from 'next/link'
import type { BlogBlock, InlineNode } from '@/types/blog'

function Inline({ nodes }: { nodes: InlineNode[] }) {
  return (
    <>
      {nodes.map((n, i) =>
        typeof n === 'string' ? (
          <span key={i}>{n}</span>
        ) : (
          <Link key={i} href={n.href} className="text-olive-deep underline underline-offset-4 hover:text-foreground">
            {n.text}
          </Link>
        ),
      )}
    </>
  )
}

/** Renders typed blog blocks. No raw HTML is ever injected. */
export function BlogContent({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="flex flex-col gap-6 text-base leading-[1.85]">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h2':
            return (
              <h2 key={i} id={b.id} className="mt-8 scroll-mt-28 font-serif text-3xl leading-tight text-balance md:text-4xl">
                {b.text}
              </h2>
            )
          case 'h3':
            return (
              <h3 key={i} className="mt-2 font-serif text-2xl">
                {b.text}
              </h3>
            )
          case 'p':
            return (
              <p key={i} className="text-foreground/85">
                <Inline nodes={b.content} />
              </p>
            )
          case 'ul':
            return (
              <ul key={i} className="flex list-disc flex-col gap-2 pl-6 text-foreground/85 marker:text-olive-deep">
                {b.items.map((item, j) => (
                  <li key={j}>
                    <Inline nodes={item} />
                  </li>
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol key={i} className="flex list-decimal flex-col gap-2 pl-6 text-foreground/85 marker:text-olive-deep">
                {b.items.map((item, j) => (
                  <li key={j}>
                    <Inline nodes={item} />
                  </li>
                ))}
              </ol>
            )
          case 'callout':
            return (
              <aside key={i} className="rounded-2xl bg-olive-soft p-6 md:p-8">
                <p className="eyebrow mb-3">{b.title}</p>
                <p className="text-foreground/85">
                  <Inline nodes={b.content} />
                </p>
              </aside>
            )
        }
      })}
    </div>
  )
}
