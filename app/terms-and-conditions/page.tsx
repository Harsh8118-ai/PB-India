import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { JsonLd } from '@/components/seo/json-ld'
import { crumbs } from '@/lib/breadcrumbs'
import { buildMetadata } from '@/lib/metadata'
import { breadcrumbListSchema } from '@/lib/structured-data'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = buildMetadata({
  title: 'Terms and conditions',
  description: 'Terms for using the Indian Booths website, including notes on proposed specifications, illustrative images and quotes.',
  path: '/terms-and-conditions',
})

const sections: { title: string; body: string[] }[] = [
  { title: 'Using this site', body: ['This website is provided for information about photo booth formats, rentals and equipment from {site}. By using it you agree to these terms.'] },
  { title: 'Information and specifications', body: ['Product descriptions and specifications are proposed standard configurations for guidance. Exact hardware, dimensions, speeds and capacities are confirmed in your written quote and are not guaranteed by the website.'] },
  { title: 'Images', body: ['Images on this site are illustrations created for design purposes unless stated otherwise. They are not photographs of real events.'] },
  { title: 'Quotes and bookings', body: ['Availability, pricing and inclusions are confirmed individually after you enquire. A booking or purchase is only agreed when confirmed in writing by {site}.'] },
  { title: 'Intellectual property', body: ['The text, design and other content of this site belong to {site} or its licensors. Please do not copy or reuse them without permission.'] },
  { title: 'Changes', body: ['We may update these terms as the site changes. The date above shows when they were last updated.'] },
]

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbListSchema(crumbs.terms)} />
      <PageHero eyebrow="Legal" title="Terms and conditions" crumbs={crumbs.terms} />
      <section className="mx-auto max-w-3xl px-5 pb-24 md:px-8">
        <p className="mb-10 text-sm text-muted-foreground">Last updated: 13 December 2026</p>
        <div className="flex flex-col gap-10">
          {sections.map((s) => (
            <section key={s.title} className="flex flex-col gap-3">
              <h2 className="font-serif text-3xl">{s.title}</h2>
              {s.body.map((para, i) => (
                <p key={i} className="text-base leading-relaxed text-muted-foreground">
                  {para.replace('{site}', siteConfig.name)}
                </p>
              ))}
            </section>
          ))}
        </div>
      </section>
    </>
  )
}
