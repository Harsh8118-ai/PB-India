import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import type { Crumb } from '@/lib/structured-data'

/**
 * Visible breadcrumb trail. The last crumb is the current page.
 * The matching BreadcrumbList JSON-LD is emitted by each route file from the
 * same `crumbs` source (lib/breadcrumbs.ts), so this component renders UI only.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ name: 'Home', href: '/' }, ...items]
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-muted-foreground">
        {all.map((item, i) => {
          const last = i === all.length - 1
          return (
            <li key={item.name} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="size-3" aria-hidden="true" />}
              {item.href && !last ? (
                <Link href={item.href} className="inline-flex min-h-6 min-w-6 items-center hover:text-foreground">
                  {item.name}
                </Link>   
              ) : (
                <span aria-current={last ? 'page' : undefined} className={last ? 'text-foreground' : undefined}>
                  {item.name}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
