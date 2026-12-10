import Image from 'next/image'
import Link from 'next/link'
import { CtaLink } from '@/components/site/cta'

const occasions = [
  { id: 'weddings', name: 'Weddings', text: 'Portraits with feeling, made for your people.', image: '/images/gallery-1.png', alt: 'A bride and friends laughing over a fresh photo strip' },
  { id: 'corporate', name: 'Corporate & brands', text: 'On-brand experiences that invite participation.', image: '/images/gallery-2.png', alt: 'A branded photo booth installation at a corporate convention' },
  { id: 'private-parties', name: 'Parties', text: 'High-energy formats for milestone moments.', image: '/images/gallery-3.png', alt: 'A floral arch photo booth set at an outdoor garden party' },
]

export function RentalSection() {
  return (
    <section id="rent" className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 lg:grid-cols-12 lg:gap-10 lg:py-28">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <p className="eyebrow text-background">Rent for your event</p>
          <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">The guest experience they&apos;ll keep talking about</h2>
          <p className="max-w-md text-sm leading-loose text-background/75">
            Choose the occasion and we&apos;ll help match your setting, audience and creative direction to the right booth.
          </p>
          <CtaLink href="/rent" variant="light" className="self-start">
            Plan your event
          </CtaLink>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
          {occasions.map((o, i) => (
            <li key={o.id}>
              <Link href={`/rent#${o.id}`} className="group flex h-full flex-col border border-background/20 transition-colors hover:border-background/50">
                <div className="relative aspect-[25/24] overflow-hidden">
                  <Image src={o.image} alt={o.alt} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
                <div className="flex flex-1 flex-col gap-5 p-6">
                  <span className="text-[10px] tracking-[0.2em] text-background/60">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-serif text-3xl">{o.name}</h3>
                  <div className="mt-auto flex items-end justify-between gap-4">
                    <p className="text-xs leading-relaxed text-background/75">{o.text}</p>
                    <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full border border-background/50 transition-colors group-hover:bg-background group-hover:text-foreground">
                      <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.3">
                        <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
