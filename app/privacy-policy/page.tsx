import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { JsonLd } from '@/components/seo/json-ld'
import { crumbs } from '@/lib/breadcrumbs'
import { buildMetadata } from '@/lib/metadata'
import { breadcrumbListSchema } from '@/lib/structured-data'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = buildMetadata({
  title: 'Privacy policy',
  description: 'How Indian Booths handles information when you browse the site, use the enquiry form or contact us.',
  path: '/privacy-policy',
})

const sections: { title: string; body: string[] }[] = [
  { title: 'What this site collects', body: ['{site} does not store the details you type into the enquiry form. The form prepares a message that you choose to send to us on WhatsApp.', 'If analytics is enabled on this site, it may collect information such as pages visited and the device and browser used, in aggregate and without your name or contact details.'] },
  { title: 'WhatsApp and other services', body: ['When you continue to WhatsApp, your message is handled by WhatsApp under its own terms and privacy policy. Please review them before sending personal information.', 'Links to social profiles and other sites are provided for convenience; those services have their own privacy practices.'] },
  { title: 'How we use enquiry information', body: ['Information you send us in an enquiry is used to respond to you, prepare quotes and plan events or purchases. We do not sell it.'] },
  { title: 'Your choices', body: ['You can ask us to correct or delete information you have sent us by contacting us through the details on the contact page.'] },
  { title: 'Changes', body: ['We may update this policy as the site changes. The date above shows when it was last updated.'] },
]

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbListSchema(crumbs.privacy)} />
      <PageHero eyebrow="Legal" title="Privacy policy" crumbs={crumbs.privacy} />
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
