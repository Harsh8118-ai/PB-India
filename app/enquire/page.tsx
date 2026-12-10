import type { Metadata } from 'next'
import { MessageCircle } from 'lucide-react'
import { Breadcrumbs } from '@/components/site/page-intro'
import { EnquiryForm } from '@/components/enquire/enquiry-form'
import { booths, WHATSAPP_URL } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Enquire',
  description: 'Send a rental or purchase enquiry to Photo Booth India, or message us on WhatsApp.',
}

export default async function EnquirePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams
  const get = (k: string) => (typeof sp[k] === 'string' ? (sp[k] as string) : '')
  const type = get('type') === 'purchase' ? 'purchase' : 'rental'
  const boothNames = booths.map((b) => b.name)
  const booth = boothNames.includes(get('booth')) ? get('booth') : ''

  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 pt-10 md:px-8 lg:grid-cols-12 lg:gap-16 lg:pt-14">
      <div className="flex flex-col gap-8 lg:col-span-5">
        <Breadcrumbs items={[{ href: '/', name: 'Home' }, { name: 'Enquire' }]} />
        <p className="eyebrow">Contact & Enquiries</p>
        <h1 className="font-serif text-5xl font-medium leading-[1.05] text-balance md:text-6xl">Tell us about your plans.</h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          Choose the enquiry that fits. Rental enquiries are for events; purchase enquiries are for businesses exploring equipment.
          Keep it brief — the team will follow up with the details.
        </p>
        <div className="flex flex-col gap-4 rounded-2xl bg-card p-6">
          <p className="eyebrow">Prefer to chat?</p>
          <p className="text-sm leading-relaxed text-muted-foreground">Message us on WhatsApp for a quick conversation.</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full border border-foreground/25 px-6 text-sm font-semibold transition-colors hover:border-foreground"
          >
            <MessageCircle className="size-4 text-olive-deep" aria-hidden="true" />
            Message on WhatsApp
          </a>
        </div>
      </div>
      <div className="lg:col-span-7">
        <EnquiryForm
          key={`${type}-${booth}`}
          initialType={type}
          initialBooth={booth}
          initialCity={get('city')}
          initialEvent={get('event')}
          boothNames={boothNames}
          purchasableNames={booths.filter((b) => b.purchasable).map((b) => b.name)}
        />
      </div>
    </section>
  )
}
