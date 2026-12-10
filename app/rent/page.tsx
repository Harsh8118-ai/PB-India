import type { Metadata } from 'next'
import Image from 'next/image'
import { PageIntro } from '@/components/site/page-intro'
import { CtaLink, TextLink } from '@/components/site/cta'
import { Gallery } from '@/components/home/gallery'
import { FinalCta } from '@/components/site/final-cta'
import { booths, services } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Rent a Photo Booth',
  description: 'Photo booth rental experiences for weddings, corporate events, private parties and brand activations across India.',
}

const serviceImages: Record<string, { src: string; alt: string }> = {
  weddings: { src: '/images/gallery-1.png', alt: 'A bride and friends laughing over a photo strip' },
  corporate: { src: '/images/gallery-2.png', alt: 'A branded photo booth at a corporate convention' },
  'private-parties': { src: '/images/gallery-4.png', alt: 'A family posing together at a photo booth' },
  'brand-activations': { src: '/images/booth-ai.png', alt: 'A guest using an AI photo booth kiosk' },
}

export default function RentPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: '/', name: 'Home' }, { name: 'Rental Services' }]}
        eyebrow="For Events · Rent a Booth"
        title="Rental experiences"
        text="Choose the occasion, explore the booths that suit it and send an enquiry with your event details."
      >
        <CtaLink href="/enquire?type=rental" className="self-start">
          Start a Rental Enquiry
        </CtaLink>
      </PageIntro>

      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-5 py-20 md:px-8 lg:gap-28 lg:py-24">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} className="grid scroll-mt-28 gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className={`relative aspect-[3/2] overflow-hidden rounded-2xl bg-muted lg:col-span-7 ${i % 2 ? 'lg:order-last' : ''}`}>
              <Image src={serviceImages[s.id].src} alt={serviceImages[s.id].alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-5 lg:col-span-5">
              <h2 className="font-serif text-4xl font-medium md:text-5xl">{s.name}</h2>
              <p className="text-base leading-relaxed text-muted-foreground">{s.text}</p>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Popular choices: </span>
                {booths.slice(i, i + 3).map((b) => b.name).join(', ')}
              </p>
              <TextLink href={`/enquire?type=rental&event=${encodeURIComponent(s.name)}`}>{`Enquire about ${s.name.toLowerCase()}`}</TextLink>
            </div>
          </section>
        ))}
      </div>

      <Gallery eyebrow="From recent celebrations" title="Moments guests take home" />
      <FinalCta />
    </>
  )
}
