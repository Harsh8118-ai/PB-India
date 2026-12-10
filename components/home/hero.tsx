import Image from 'next/image'
import { CtaLink } from '@/components/site/cta'

export function Hero() {
  return (
    <section className="grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-8 px-5 pb-14 pt-14 md:px-8 lg:py-16 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12">
        <p className="eyebrow">India&apos;s photo booth destination</p>
        <h1 className="font-serif text-6xl leading-[0.98] text-balance sm:text-7xl xl:text-[6.25rem]">
          Discover the world of <em className="text-olive">photo booth</em> experiences
        </h1>
        <p className="max-w-lg text-base leading-loose text-muted-foreground">
          Explore thoughtful, beautifully made booths for unforgettable weddings, brand moments and celebrations across India.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <CtaLink href="/booths">Explore booths</CtaLink>
          <CtaLink href="/rent" variant="outline">
            Find a booth
          </CtaLink>
        </div>
        <div className="mt-6 flex items-center gap-5 text-olive">
          <span className="font-serif text-3xl">01</span>
          <p className="text-[11px] uppercase leading-relaxed tracking-[0.2em] text-muted-foreground">
            Curated experiences
            <br />
            for remarkable occasions
          </p>
        </div>
      </div>

      <div className="relative min-h-[32rem] overflow-hidden rounded-tl-[6rem] bg-muted lg:min-h-0 lg:rounded-tl-[10rem]">
        <Image
          src="/images/hero.png"
          alt="A couple laughing in front of an ivory photo booth draped with jasmine and marigold at a wedding reception"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
        <div className="absolute bottom-24 right-6 flex size-32 flex-col items-center justify-center gap-1 rounded-full bg-background/95 text-center lg:bottom-28 lg:right-8">
          <span className="text-[9px] uppercase tracking-[0.24em] text-muted-foreground">Made for</span>
          <span className="font-serif text-xl">the moment</span>
        </div>
      </div>
    </section>
  )
}
