import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cities, cityPath } from '@/data/cities'
import { TextLink } from '@/components/site/cta'

const featured = ['delhi', 'mumbai', 'bengaluru', 'jaipur', 'pune', 'hyderabad']

/** `featured` shows six cities in the bordered grid plus links to the rest; `all` shows all fifteen. */
export function Locations({ variant = 'featured' }: { variant?: 'featured' | 'all' }) {
  const main = variant === 'all' ? cities : cities.filter((c) => featured.includes(c.slug))
  const others = variant === 'all' ? [] : cities.filter((c) => !featured.includes(c.slug))
  return (
    <section id="locations">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
        {variant === 'featured' && (
          <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="flex flex-col gap-6 lg:col-span-8">
              <p className="eyebrow">Across India</p>
              <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
                Explore photo booths <em className="text-olive">by city</em>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-4">Rental and purchase enquiries are open in fifteen cities. Availability for your date is confirmed when you enquire.</p>
          </div>
        )}
        <ul className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {main.map((c) => (
            <li key={c.slug} className="border-b border-r border-border">
              <Link href={cityPath(c.slug)} className="group flex items-center justify-between gap-6 px-7 py-8 transition-colors hover:bg-secondary/60">
                <span className="flex flex-col gap-2">
                  <span className="font-serif text-3xl">{c.name}</span>
                  <span className="text-xs text-muted-foreground">{c.blurb}</span>
                </span>
                <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={1.25} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        {others.length > 0 && (
          <div className="mt-10 flex flex-col gap-6">
            <ul className="flex flex-wrap gap-x-6 text-sm text-muted-foreground">
              {others.map((c) => (
                <li key={c.slug}>
                  <Link href={cityPath(c.slug)} className="inline-flex min-h-8 items-center underline-offset-4 hover:text-foreground hover:underline">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
            <TextLink href="/locations">Explore all Indian cities</TextLink>
          </div>
        )}
      </div>
    </section>
  )
}
