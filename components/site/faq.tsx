import { Plus } from 'lucide-react'

export type FaqItem = { q: string; a: string }

export const homeFaqs: FaqItem[] = [
  { q: 'What photo booth categories are available?', a: 'You can explore six categories: 360, Magazine, Mirror Selfie, Vintage, AI and DSLR photo booths. Each has its own page with an overview, features and event applications.' },
  { q: 'Can I rent a photo booth for my wedding?', a: 'Yes. Browse the booths, choose the experience that suits your celebration and send a rental enquiry with your event date and location. Our team will respond with the details.' },
  { q: 'Do you offer booths for corporate events?', a: 'Photo booths can be arranged for conferences, award nights, offsites and brand activations. Share your event details in a rental enquiry to discuss options.' },
  { q: 'Can I purchase photo booth equipment?', a: 'Selected booths are available for purchase. Visit the Purchase section, review the equipment and submit a purchase enquiry to receive product information.' },
  { q: 'Which locations do you serve?', a: 'Featured locations include Delhi NCR, Mumbai, Bangalore, Jaipur, Pune and Hyderabad. For other cities, mention your location in your enquiry.' },
  { q: 'How do enquiries work?', a: 'Choose a rental or purchase enquiry, complete a short form or message us on WhatsApp. The team will get back to you with relevant information.' },
]

export function Faq({ items = homeFaqs, title = 'Frequently asked questions' }: { items?: FaqItem[]; title?: string }) {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-28">
      <div className="flex flex-col gap-5 lg:col-span-4">
        <p className="eyebrow">FAQ</p>
        <h2 className="font-serif text-4xl font-medium leading-tight text-balance md:text-5xl">{title}</h2>
      </div>
      <ul className="border-t border-border lg:col-span-7 lg:col-start-6">
        {items.map((item) => (
          <li key={item.q} className="border-b border-border">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left font-serif text-xl md:text-2xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus className="size-5 shrink-0 text-olive-deep transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="max-w-2xl pb-6 text-base leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          </li>
        ))}
      </ul>
    </section>
  )
}
