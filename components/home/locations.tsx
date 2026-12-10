import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cities } from '@/lib/site-data'
import { TextLink } from '@/components/site/cta'

export function Locations({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section id="locations">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
        {showHeading && (
          <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="flex flex-col gap-6 lg:col-span-8">
              <p className="eyebrow">Pan-India presence</p>
              <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
                Explore photo booths <em className="text-olive">by city</em>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-4">
              Available for destination celebrations, venue installations and equipment delivery across major Indian cities.
            </p>
          </div>
        )}
        <ul className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((c) => (
            <li key={c.id} id={c.id} className="scroll-mt-28 border-b border-r border-border">
              <Link
                href={`/enquire?city=${encodeURIComponent(c.name)}`}
                className="group flex items-center justify-between gap-6 px-7 py-8 transition-colors hover:bg-secondary/60"
              >
                <span className="flex flex-col gap-2">
                  <span className="font-serif text-3xl">{c.name}</span>
                  <span className="text-xs text-muted-foreground">{c.areas}</span>
                </span>
                <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={1.25} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        {showHeading && <TextLink href="/locations#other-cities" className="mt-10">Explore other Indian cities</TextLink>}
      </div>
    </section>
  )
}
