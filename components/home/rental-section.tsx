import Link from 'next/link'
import { CtaLink, ArrowBadge } from '@/components/site/cta'
import { MediaFrame } from '@/components/site/media-frame'
import { images } from '@/data/images'

const occasions = [
  { id: 'weddings', name: 'Weddings', text: 'Portraits with feeling, made for your people.', image: images.galleryWedding },
  { id: 'corporate-events', name: 'Corporate & brands', text: 'On-brand experiences that invite participation.', image: images.galleryCorporate },
  { id: 'private-celebrations', name: 'Parties', text: 'High-energy formats for milestone moments.', image: images.galleryGarden },
]

export function RentalSection() {
  return (
    <section id="rent" className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 lg:grid-cols-12 lg:gap-10 lg:py-28">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <p className="eyebrow on-dark">Rent for your event</p>
          <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">The guest experience they’ll keep talking about</h2>
          <p className="max-w-md text-sm leading-loose text-background/75">Choose the occasion and we’ll help match your setting, audience and creative direction to the right booth.</p>
          <CtaLink href="/rent" variant="light" className="self-start" track={{ event: 'explore_rent_click', location: 'home-rent' }}>
            Plan your event
          </CtaLink>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
          {occasions.map((o, i) => (
            <li key={o.id}>
              <Link href={`/rent#${o.id}`} className="group flex h-full flex-col border border-background/20 transition-colors hover:border-background/50">
                <MediaFrame image={o.image} sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 100vw" className="aspect-[25/24]" imgClassName="transition-transform duration-700 group-hover:scale-[1.04]" />
                <div className="flex flex-1 flex-col gap-5 p-6">
                  <span className="text-[10px] tracking-[0.2em] text-background/60">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-serif text-3xl">{o.name}</h3>
                  <div className="mt-auto flex items-end justify-between gap-4">
                    <p className="text-xs leading-relaxed text-background/75">{o.text}</p>
                    <ArrowBadge tone="dark" className="size-10 shrink-0 group-hover:bg-background group-hover:text-foreground" />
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
