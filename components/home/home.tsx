import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ArrowBadge, CtaLink, TextLink } from '@/components/site/cta'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'
import { IllustrationNote, MediaFrame } from '@/components/site/media-frame'
import { ProductGrid } from '@/components/products/product-grid'
import { cities, cityPath } from '@/data/cities'
import { homeFaqs } from '@/data/faqs'
import { images } from '@/data/images'
import { products } from '@/data/products'

const occasions = [
  {
    id: 'weddings',
    name: 'Weddings',
    text: 'Portraits with feeling, made for your people.',
    image: images.galleryWedding,
  },
  {
    id: 'corporate-events',
    name: 'Corporate & brands',
    text: 'On-brand experiences that invite participation.',
    image: images.galleryCorporate,
  },
  {
    id: 'private-celebrations',
    name: 'Parties',
    text: 'High-energy formats for milestone moments.',
    image: images.galleryGarden,
  },
]

const purchasePoints = [
  'Find a booth format that fits your business',
  'Review equipment and configuration options',
  'Explore the opportunity with a clear enquiry',
]

const featuredCities = [
  'delhi',
  'mumbai',
  'bengaluru',
  'jaipur',
  'pune',
  'hyderabad',
]

const engagementBenefits = [
  {
    number: '01',
    title: 'Attract attention',
    text: 'Give visitors an interactive reason to stop, explore and engage with your brand at events and exhibitions.',
  },
  {
    number: '02',
    title: 'Create branded experiences',
    text: 'Bring your campaign identity into the experience through considered booth presentation and customised creative.',
  },
  {
    number: '03',
    title: 'Encourage participation',
    text: 'Turn passive audiences into active participants with photo and video experiences designed around your event.',
  },
  {
    number: '04',
    title: 'Make moments shareable',
    text: 'Give guests content they can enjoy and share, extending the experience beyond the event itself.',
  },
]

export function Home() {
  const mainCities = cities.filter((city) =>
    featuredCities.includes(city.slug),
  )
  const otherCities = cities.filter(
    (city) => !featuredCities.includes(city.slug),
  )

  return (
    <>
      {/* Hero */}
      <section className="grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-2">
        <div className="flex flex-col justify-center gap-8 px-5 pb-14 pt-14 md:px-8 lg:py-16 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12">
          <p className="eyebrow">Photo-led experiences across India</p>

          <h1 className="font-serif text-5xl leading-[1.02] text-balance sm:text-6xl xl:text-[4.25rem]">
            Photo Booth <em className="text-olive">Experiences</em> &amp; Brand
            Engagement Across India
          </h1>

          <p className="max-w-lg text-base leading-loose text-muted-foreground">
            Discover, rent and buy photo booths for weddings, corporate events,
            exhibitions and brand activations. Create interactive experiences
            that bring people together and make every occasion more memorable.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaLink
              href="/products"
              track={{ event: 'explore_booths_click', location: 'hero' }}
            >
              Explore photo booths
            </CtaLink>
            <CtaLink
              href="/rent"
              variant="outline"
              track={{ event: 'explore_rent_click', location: 'hero' }}
            >
              Rent for an event
            </CtaLink>
          </div>

          <TextLink
            href="/purchase"
            track={{ event: 'explore_purchase_click', location: 'hero' }}
          >
            Explore photo booths for sale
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

        <MediaFrame
          image={images.hero}
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
          showTag
          className="min-h-[32rem] rounded-tl-[6rem] lg:min-h-0 lg:rounded-tl-[10rem]"
        >
          <div className="absolute bottom-24 right-6 hidden size-32 flex-col items-center justify-center gap-1 rounded-full bg-background/95 text-center sm:flex lg:bottom-32 lg:right-8">
            <span className="text-[9px] uppercase tracking-[0.24em] text-muted-foreground">
              Made for
            </span>
            <span className="font-serif text-xl">the moment</span>
          </div>
        </MediaFrame>
      </section>

      {/* Brand introduction */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-8 lg:grid-cols-12 lg:gap-8 lg:py-28">
        <div className="lg:col-span-3">
          <p className="eyebrow">More than a photograph</p>
        </div>

        <h2 className="font-serif text-4xl leading-[1.12] text-pretty md:text-6xl lg:col-span-6">
          We bring together photo booth experiences that make occasions feel
          <em className="text-olive"> unforgettable.</em>
        </h2>

        <div className="flex flex-col gap-8 lg:col-span-3 lg:justify-end lg:pl-6">
          <p className="text-xs leading-loose text-muted-foreground">
            From intimate wedding celebrations to large-scale brand activations,
            explore different booth formats, compare their features and find an
            experience suited to your audience and occasion.
          </p>
          <TextLink href="/about">Meet Indian Booths</TextLink>
        </div>
      </section>

      {/* Booth categories */}
      <section id="booths" className="bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <div className="mb-16 flex flex-col gap-6">
            <p className="eyebrow">Explore the collection</p>
            <h2 className="max-w-3xl font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
              Find the right booth for every{' '}
              <em className="text-olive">kind of occasion.</em>
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Explore {products.length} photo booth formats for weddings,
              celebrations, corporate events and interactive brand experiences.
            </p>
          </div>

          <ProductGrid products={products} />
        </div>
      </section>

      {/* Brand engagement */}
      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="flex flex-col gap-7 lg:col-span-5">
            <p className="eyebrow">Experiential brand engagement</p>
            <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
              Turn brand interactions into{' '}
              <em className="text-olive">experiences worth sharing.</em>
            </h2>
            <p className="max-w-md text-sm leading-loose text-muted-foreground">
              Bring your audience into the experience with photo and video
              activations designed for exhibitions, product launches, corporate
              events and branded occasions.
            </p>
            <CtaLink
              href="/rent"
              className="self-start"
              track={{
                event: 'explore_rent_click',
                location: 'brand-engagement',
              }}
            >
              Plan a brand activation
            </CtaLink>
          </div>

          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
            {engagementBenefits.map((benefit) => (
              <article
                key={benefit.number}
                className="flex flex-col gap-4 border-t border-border pt-6"
              >
                <span className="text-[11px] tracking-[0.2em] text-muted-foreground">
                  {benefit.number}
                </span>
                <h3 className="font-serif text-2xl md:text-3xl">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {benefit.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Rental */}
      <section id="rent" className="bg-foreground text-background">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 lg:grid-cols-12 lg:gap-10 lg:py-28">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <p className="eyebrow on-dark">Photo booth rental</p>
            <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
              Give your guests an experience they’ll keep talking about.
            </h2>
            <p className="max-w-md text-sm leading-loose text-background/75">
              Choose the occasion and we’ll help match your setting, audience
              and creative direction to a suitable photo booth experience.
            </p>
            <CtaLink
              href="/rent"
              variant="light"
              className="self-start"
              track={{ event: 'explore_rent_click', location: 'home-rent' }}
            >
              Plan your event
            </CtaLink>
          </div>

          <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {occasions.map((occasion, index) => (
              <li key={occasion.id}>
                <Link
                  href={`/rent#${occasion.id}`}
                  className="group flex h-full flex-col border border-background/20 transition-colors hover:border-background/50"
                >
                  <MediaFrame
                    image={occasion.image}
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 100vw"
                    className="aspect-[25/24]"
                    imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="flex flex-1 flex-col gap-5 p-6">
                    <span className="text-[10px] tracking-[0.2em] text-background/60">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-serif text-3xl">{occasion.name}</h3>
                    <div className="mt-auto flex items-end justify-between gap-4">
                      <p className="text-xs leading-relaxed text-background/75">
                        {occasion.text}
                      </p>
                      <ArrowBadge
                        tone="dark"
                        className="size-10 shrink-0 group-hover:bg-background group-hover:text-foreground"
                      />
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Purchase */}
      <section
        id="purchase"
        className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-12 lg:gap-16 lg:py-0"
      >
        <MediaFrame
          image={images.purchase}
          sizes="(min-width: 1024px) 50vw, 100vw"
          showTag
          className="aspect-[4/5] rounded-tl-[6rem] lg:col-span-6 lg:aspect-auto lg:min-h-[52rem] lg:rounded-tl-[9rem]"
        />

        <div className="flex flex-col justify-center gap-8 lg:col-span-6 lg:py-24 lg:pl-8">
          <p className="eyebrow">Explore photo booths for sale</p>
          <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
            Build your next opportunity with the{' '}
            <em className="text-olive">right equipment.</em>
          </h2>
          <p className="max-w-lg text-sm leading-loose text-muted-foreground">
            For photographers, event professionals, venues and entrepreneurs.
            Explore photo booth equipment, compare available configurations and
            enquire about the setup that fits your plans.
          </p>

          <ol className="flex flex-col border-t border-border">
            {purchasePoints.map((point, index) => (
              <li
                key={point}
                className="flex items-center gap-6 border-b border-border py-5 text-sm"
              >
                <span className="text-[11px] text-muted-foreground">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {point}
              </li>
            ))}
          </ol>

          <CtaLink
            href="/purchase"
            className="mt-2 self-start"
            track={{
              event: 'explore_purchase_click',
              location: 'home-purchase',
            }}
          >
            Explore photo booths for sale
          </CtaLink>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <div className="mb-14 flex flex-col gap-6">
            <p className="eyebrow">Moments we design for</p>
            <h2 className="max-w-3xl font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
              Made for the moments between the moments.
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Explore visual concepts for wedding celebrations, private parties
              and corporate experiences. Replace illustrative assets with
              genuine event photography as your portfolio grows.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-[1.75fr_1fr_1.25fr] md:grid-rows-[16rem_16rem_auto]">
            <MediaFrame
              image={images.galleryWedding}
              sizes="(min-width: 768px) 45vw, 100vw"
              className="group aspect-[4/3] rounded-bl-[5rem] md:row-span-2 md:aspect-auto"
              imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <MediaFrame
              image={images.galleryGarden}
              sizes="(min-width: 768px) 25vw, 100vw"
              className="group aspect-[3/4] md:row-span-2 md:aspect-auto"
              imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <MediaFrame
              image={images.galleryCorporate}
              sizes="(min-width: 768px) 30vw, 100vw"
              className="group aspect-[3/2] md:aspect-auto"
              imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <MediaFrame
              image={images.galleryFamily}
              sizes="(min-width: 768px) 30vw, 100vw"
              className="group aspect-[3/2] md:aspect-auto"
              imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <blockquote className="flex flex-col gap-4 bg-olive-deep px-8 py-10 text-background md:px-10">
              <p className="font-serif text-3xl leading-snug text-pretty">
                “The best photographs happen when nobody is trying too hard.”
              </p>
              <footer className="text-[11px] uppercase tracking-[0.22em]">
                The Indian Booths way
              </footer>
            </blockquote>
          </div>

          <IllustrationNote className="mt-8 max-w-2xl" />
        </div>
      </section>

      {/* Locations */}
      <section id="locations">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="flex flex-col gap-6 lg:col-span-8">
              <p className="eyebrow">Across India</p>
              <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
                Explore photo booths <em className="text-olive">by city.</em>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-4">
              Explore our listed service locations. Availability, travel
              arrangements and event coverage are confirmed for each enquiry.
            </p>
          </div>

          <ul className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
            {mainCities.map((city) => (
              <li key={city.slug} className="border-b border-r border-border">
                <Link
                  href={cityPath(city.slug)}
                  className="group flex items-center justify-between gap-6 px-7 py-8 transition-colors hover:bg-secondary/60"
                >
                  <span className="flex flex-col gap-2">
                    <span className="font-serif text-3xl">{city.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {city.blurb}
                    </span>
                  </span>
                  <ArrowRight
                    className="size-5 shrink-0 transition-transform group-hover:translate-x-1"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-6">
            <ul className="flex flex-wrap gap-x-6 text-sm text-muted-foreground">
              {otherCities.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={cityPath(city.slug)}
                    className="inline-flex min-h-8 items-center underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {city.name}
                  </Link>
                </li>
              ))}
            </ul>
            <TextLink href="/locations">Explore all {cities.length} locations</TextLink>
          </div>
        </div>
      </section>

      {/* Why Indian Booths */}
      <section className="bg-secondary/60">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-28">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="eyebrow">The Indian Booths approach</p>
            <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-6xl">
              Considered, from first look to{' '}
              <em className="text-olive">final frame.</em>
            </h2>
          </div>

          <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7">
            <li className="flex flex-col gap-3 border-t border-foreground/15 pt-6">
              <h3 className="font-serif text-2xl md:text-3xl">
                {products.length} booth formats to explore
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Compare different photo booth experiences and find a format
                suited to your event or business.
              </p>
            </li>
            <li className="flex flex-col gap-3 border-t border-foreground/15 pt-6">
              <h3 className="font-serif text-2xl md:text-3xl">
                Rental and purchase options
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Explore a booth for a single occasion or equipment for a
                longer-term business opportunity.
              </p>
            </li>
            <li className="flex flex-col gap-3 border-t border-foreground/15 pt-6">
              <h3 className="font-serif text-2xl md:text-3xl">
                Experiences for events and brands
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Discover photo-led experiences for weddings, celebrations,
                exhibitions and corporate activations.
              </p>
            </li>
            <li className="flex flex-col gap-3 border-t border-foreground/15 pt-6">
              <h3 className="font-serif text-2xl md:text-3xl">
                {cities.length} listed locations
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Explore our city pages and enquire about availability and
                arrangements for your event.
              </p>
            </li>
            <li className="flex flex-col gap-3 border-t border-foreground/15 pt-6">
              <h3 className="font-serif text-2xl md:text-3xl">
                A straightforward enquiry
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Share your event or equipment requirements to start a
                conversation about the right setup.
              </p>
            </li>
            <li className="flex flex-col gap-3 border-t border-foreground/15 pt-6">
              <h3 className="font-serif text-2xl md:text-3xl">
                For people and businesses
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Find relevant options for couples, planners, venues,
                photographers and entrepreneurs.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* FAQ and final CTA */}
      <Faq items={homeFaqs} title="Photo booth questions, answered" />
      <FinalCta />
    </>
  )
}
