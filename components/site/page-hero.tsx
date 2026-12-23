import { Breadcrumbs } from '@/components/site/breadcrumbs'
import type { Crumb } from '@/lib/structured-data'

/** Editorial page intro: breadcrumbs, eyebrow + large serif H1 on the left, supporting text on the right. */
export function PageHero({ eyebrow, title, intro, crumbs, children }: { eyebrow: string; title: React.ReactNode; intro?: string; crumbs: Crumb[]; children?: React.ReactNode }) {
  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-8 px-5 pb-12 pt-10 md:px-8 lg:pb-16 lg:pt-14">
      <Breadcrumbs items={crumbs} />
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="font-serif text-5xl leading-[1.05] text-balance md:text-6xl lg:text-7xl">{title}</h1>
        </div>
        {(intro || children) && (
          <div className="flex flex-col gap-6 lg:col-span-4 lg:col-start-9">
            {intro && <p className="text-base leading-relaxed text-muted-foreground">{intro}</p>}
            {children}
          </div>
        )}
      </div>
    </section>
  )
}
