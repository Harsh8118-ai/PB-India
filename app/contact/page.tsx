import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/pages/page-hero'
import { EnquirySection } from '@/components/enquiry/enquiry-section'
import { Faq } from '@/components/site/faq'
import { buildMetadata } from '@/lib/metadata'
import { getContactEmail, getSocialLinks, getTelUrl, getWhatsAppUrl } from '@/lib/site-config'
import { buildEnquiryMessage } from '@/lib/whatsapp'
import { homeFaqs } from '@/data/faqs'

export const metadata: Metadata = buildMetadata({
  title: 'Rent or Buy a Photo Booth: Contact Us',
  description: 'Send an enquiry to rent or buy a photo booth anywhere in India. Share your event, city and preferred booth and continue on WhatsApp.',
  path: '/contact',
})

export default function Page() {
  const whatsapp = getWhatsAppUrl(buildEnquiryMessage({ intent: 'general' }))
  const tel = getTelUrl()
  const email = getContactEmail()
  const socials = getSocialLinks()

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell us what you <em className="text-olive">have in mind</em>
          </>
        }
        intro="Share a few details and the form prepares an enquiry for WhatsApp. We will reply with availability, suggestions and a quote."
        crumbs={[{ name: 'Contact' }]}
      />
      <section id="enquiry" className="mx-auto grid max-w-7xl scroll-mt-28 gap-12 px-5 pb-20 md:px-8 lg:grid-cols-12 lg:pb-24">
        <div className="rounded-2xl border border-border bg-card p-6 md:p-10 lg:col-span-7">
          <EnquirySection />
        </div>
        <aside className="flex flex-col gap-8 lg:col-span-4 lg:col-start-9">
          <div className="flex flex-col gap-4">
            <h2 className="eyebrow">Helpful to include</h2>
            <ul className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
              <li>— Event type, date and city</li>
              <li>— Venue name, if you have one</li>
              <li>— Expected guest count</li>
              <li>— The booth you are considering</li>
              <li>— Logos, names or colours for custom designs</li>
            </ul>
          </div>
          {(whatsapp || tel || email) && (
            <div className="flex flex-col gap-4">
              <h2 className="eyebrow">Reach us directly</h2>
              <ul className="flex flex-col text-sm">
                {whatsapp && (
                  <li>
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-8 items-center text-olive-deep underline underline-offset-4" data-track="whatsapp_click" data-track-location="contact-page">
                      Message us on WhatsApp
                    </a>
                  </li>
                )}
                {tel && (
                  <li>
                    <a href={tel} className="inline-flex min-h-8 items-center text-olive-deep underline underline-offset-4" data-track="phone_click" data-track-location="contact-page">
                      Call us
                    </a>
                  </li>
                )}
                {email && (
                  <li>
                    <a href={`mailto:${email}`} className="inline-flex min-h-8 items-center text-olive-deep underline underline-offset-4" data-track="email_click" data-track-location="contact-page">
                      {email}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
          {socials.length > 0 && (
            <div className="flex flex-col gap-4">
              <h2 className="eyebrow">Follow</h2>
              <ul className="flex flex-wrap gap-x-5 text-sm">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer me" className="inline-flex min-h-8 items-center text-olive-deep underline underline-offset-4">
                      {s.name} · {s.handle}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="text-sm text-muted-foreground">
            Not ready to enquire? <Link href="/products" className="inline-flex min-h-8 items-center text-olive-deep underline underline-offset-4">Explore the photo booths</Link> first.
          </p>
        </aside>
      </section>
      <Faq items={homeFaqs.slice(0, 5)} title="Before you enquire" tone="band" />
    </>
  )
}
