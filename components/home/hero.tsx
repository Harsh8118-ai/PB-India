import { CtaLink, TextLink } from '@/components/site/cta'
import { MediaFrame } from '@/components/site/media-frame'
import { images } from '@/data/images'

export function Hero() {
  return (
    <section className="grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-8 px-5 pb-14 pt-14 md:px-8 lg:py-16 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12">
        <p className="eyebrow">India’s photo booth destination</p>
        <h1 className="font-serif text-5xl leading-[1] text-balance sm:text-6xl xl:text-[4.5rem]">
          Discover premium <em className="text-olive">photo booth</em> experiences across India
        </h1>
        <p className="max-w-lg text-base leading-loose text-muted-foreground">
          Explore thoughtful, beautifully made booths for weddings, brand moments and celebrations. Rent one for your event, or discover equipment to own.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <CtaLink href="/products" track={{ event: 'explore_booths_click', location: 'hero' }}>
            Explore photo booths
          </CtaLink>
          <CtaLink href="/rent" variant="outline" track={{ event: 'explore_rent_click', location: 'hero' }}>
            Rent for an event
          </CtaLink>
        </div>
        <TextLink href="/purchase" track={{ event: 'explore_purchase_click', location: 'hero' }}>
          Explore equipment
        </TextLink>
        <div className="mt-2 flex items-center gap-5 text-olive-deep">
          <span className="font-serif text-3xl">01</span>
          <p className="text-[11px] uppercase leading-relaxed tracking-[0.2em] text-muted-foreground">
            Curated experiences
            <br />
            for remarkable occasions
          </p>
        </div>
      </div>

      <MediaFrame image={images.hero} sizes="(min-width: 1024px) 50vw, 100vw" priority showTag className="min-h-[32rem] rounded-tl-[6rem] lg:min-h-0 lg:rounded-tl-[10rem]">
        <div className="absolute bottom-24 right-6 hidden size-32 sm:flex flex-col items-center justify-center gap-1 rounded-full bg-background/95 text-center lg:bottom-32 lg:right-8">
          <span className="text-[9px] uppercase tracking-[0.24em] text-muted-foreground">Made for</span>
          <span className="font-serif text-xl">the moment</span>
        </div>
      </MediaFrame>
    </section>
  )
}
