import type { Metadata } from 'next'
import { PageIntro } from '@/components/site/page-intro'
import { Locations } from '@/components/home/locations'
import { CtaLink } from '@/components/site/cta'
import { FinalCta } from '@/components/site/final-cta'

export const metadata: Metadata = {
  title: 'Locations',
  description: 'Discover photo booth experiences in Delhi NCR, Mumbai, Bangalore, Jaipur, Pune, Hyderabad and other Indian cities.',
}

export default function LocationsPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: '/', name: 'Home' }, { name: 'Locations' }]}
        eyebrow="Explore by Location"
        title="Photo booths across India"
        text="Select a city to begin an enquiry. Availability is confirmed for each event based on date and location."
      />
      <Locations showHeading={false} />
      <section id="other-cities" className="mx-auto grid max-w-7xl scroll-mt-28 gap-8 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-24">
        <div className="flex flex-col gap-5 lg:col-span-6">
          <p className="eyebrow">Other Indian Cities</p>
          <h2 className="font-serif text-4xl font-medium leading-tight text-balance md:text-5xl">Planning an event elsewhere?</h2>
        </div>
        <div className="flex flex-col gap-6 lg:col-span-5 lg:col-start-8">
          <p className="text-base leading-relaxed text-muted-foreground">
            If your celebration is in a city not listed here, send an enquiry with your location and event date and the team will let
            you know what is possible.
          </p>
          <CtaLink href="/enquire" className="self-start">
            Enquire for Your City
          </CtaLink>
        </div>
      </section>
      <FinalCta />
    </>
  )
}
