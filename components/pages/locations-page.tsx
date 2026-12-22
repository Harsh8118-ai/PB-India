import { Locations } from '@/components/home/locations'
import { PageHero } from './page-hero'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'
import type { Faq as FaqItem } from '@/types/product'

const faqs: FaqItem[] = [
  { q: 'Which cities do you cover?', a: 'Rental and purchase enquiries are open for Delhi, Noida, Gurugram, Faridabad, Jaipur, Udaipur, Dehradun, Chandigarh, Mumbai, Pune, Bengaluru, Hyderabad, Ahmedabad, Gandhinagar and Bhopal.' },
  { q: 'Is every booth available in every city?', a: 'All nine formats are offered for enquiry in each listed city. Availability for your date and venue is confirmed when you enquire.' },
  { q: 'My city is not listed. Can I still enquire?', a: 'Yes. Choose “Other city” in the enquiry form and tell us your venue and date. We will confirm whether we can support it.' },
]

export function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Locations"
        title={
          <>
            Photo booths in <em className="text-olive">fifteen cities</em>
          </>
        }
        intro={`Indian Booths is based in Delhi NCR and takes rental and purchase enquiries across India. Each city page covers local venue types, planning notes and the formats that suit them.`}
        crumbs={[{ name: 'Locations' }]}
      />
      <h2 className="sr-only">All locations</h2>
      <Locations variant="all" />
      <Faq items={faqs} title="About our locations" tone="band" />
      <FinalCta />
    </>
  )
}
