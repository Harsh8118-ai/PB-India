import type { Metadata } from 'next'
import { PageHero } from '@/components/pages/page-hero'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'
import { buildMetadata } from '@/lib/metadata'
import { homeFaqs, purchaseFaqs, rentFaqs } from '@/data/faqs'

export const metadata: Metadata = buildMetadata({
  title: 'Photo Booth FAQs: Renting, Buying & Planning',
  description: 'Answers to common questions about renting or buying a photo booth in India: booking, inclusions, space, cities, customisation and pricing.',
  path: '/faq',
})

export default function Page() {
  return (
    <>
      <PageHero eyebrow="FAQ" title={<>Frequently asked <em className="text-olive">questions</em></>} crumbs={[{ name: 'FAQ' }]} />
      <Faq items={homeFaqs} title="General" eyebrow="About Indian Booths" />
      <Faq items={rentFaqs} title="Renting" eyebrow="Rent" tone="band" />
      <Faq items={purchaseFaqs} title="Buying" eyebrow="Buy" />
      <FinalCta />
    </>
  )
}
