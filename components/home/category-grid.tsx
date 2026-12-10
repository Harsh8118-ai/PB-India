import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { booths, type Booth } from '@/lib/site-data'
import { ArrowBadge } from '@/components/site/cta'
import { cn } from '@/lib/utils'

const kickers: Record<string, string> = {
  '360-photo-booth': 'Immersive video',
  'magazine-photo-booth': 'Cover story',
  'mirror-selfie-booth': 'Interactive portrait',
  'vintage-photo-booth': 'Timeless character',
  'ai-photo-booth': 'Creative technology',
  'dslr-photo-booth': 'Studio quality',
}

const layouts = [
  { wrap: '', img: 'aspect-[4/5]' },
  { wrap: 'lg:mt-24', img: 'aspect-[3/4]' },
  { wrap: 'lg:mt-9', img: 'aspect-[4/5]' },
  { wrap: 'lg:mt-4', img: 'aspect-[4/5]' },
  { wrap: 'lg:mt-28', img: 'aspect-[3/4]' },
  { wrap: 'lg:mt-12', img: 'aspect-[4/5]' },
]

export function CategoryGrid({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section id="booths" className="bg-secondary">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
        {showHeading && (
          <div className="mb-16 flex flex-col gap-6">
            <p className="eyebrow">Explore the collection</p>
            <h2 className="max-w-3xl font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
              A booth for every kind of <em className="text-olive">celebration</em>
            </h2>
          </div>
        )}
        <ul className="grid gap-x-7 gap-y-16 md:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1.35fr] lg:gap-y-24">
          {booths.map((b, i) => (
            <li key={b.slug} className={layouts[i % layouts.length].wrap}>
              <BoothCard booth={b} imgClass={layouts[i % layouts.length].img} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function BoothCard({ booth, imgClass, sizes }: { booth: Booth; imgClass: string; sizes?: string }) {
  return (
    <Link href={`/booths/${booth.slug}`} className="group flex flex-col gap-7">
      <div className={cn('relative overflow-hidden rounded-tr-[4.5rem] bg-muted', imgClass)}>
        <Image
          src={booth.image}
          alt={booth.imageAlt}
          fill
          sizes={sizes ?? '(min-width: 1024px) 35vw, (min-width: 768px) 50vw, 100vw'}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <ArrowBadge className="absolute bottom-5 right-5" />
      </div>
      <div className="flex flex-col gap-5">
        <p className="eyebrow">{kickers[booth.slug] ?? (booth.purchasable ? 'Rent or purchase' : 'Available to rent')}</p>
        <h3 className="font-serif text-4xl md:text-5xl">{booth.name.replace('Photo ', '')}</h3>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{booth.summary}</p>
        <span className="inline-flex items-center gap-7 self-start border-b border-current pb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em]">
          Discover booth
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
