import { Suspense } from 'react'
import { EnquiryForm } from './enquiry-form.client'
import { products } from '@/data/products'
import { cities } from '@/data/cities'
import { getWhatsAppNumber } from '@/lib/site-config'

/** Server wrapper that supplies option lists and the (optional) WhatsApp number to the client form. */
export function EnquirySection() {
  return (
    <Suspense fallback={<div className="min-h-[32rem]" aria-busy="true" />}>
      <EnquiryForm
        whatsappNumber={getWhatsAppNumber()}
        booths={products.map((p) => ({ value: p.slug, label: p.name }))}
        cities={cities.map((c) => ({ value: c.slug, label: c.name }))}
      />
    </Suspense>
  )
}
