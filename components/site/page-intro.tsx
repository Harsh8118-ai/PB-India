import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export function Breadcrumbs({ items }: { items: { href?: string; name: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3" aria-hidden="true" />}
            {item.href ? (
              <Link href={item.href} className="hover:text-foreground">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function PageIntro({
  eyebrow,
  title,
  text,
  crumbs,
  children,
}: {
  eyebrow: string
  title: React.ReactNode
  text: string
  crumbs: { href?: string; name: string }[]
  children?: React.ReactNode
}) {
  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-8 px-5 pb-4 pt-10 md:px-8 lg:pt-14">
      <Breadcrumbs items={crumbs} />
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="font-serif text-5xl font-medium leading-[1.05] text-balance md:text-6xl lg:text-7xl">{title}</h1>
        </div>
        <div className="flex flex-col gap-6 lg:col-span-4 lg:col-start-9">
          <p className="text-base leading-relaxed text-muted-foreground">{text}</p>
          {children}
        </div>
      </div>
    </section>
  )
}
