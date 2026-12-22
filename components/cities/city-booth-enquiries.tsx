import Link from 'next/link'
import type { City } from '@/types/city'
import { EnquiryLink } from '@/components/site/enquiry-link'
import { products, productPath } from '@/data/products'

/** One row per booth with contextual rental and purchase enquiry links, e.g. "Mirror Photo Booth purchase in Mumbai". */
export function CityBoothEnquiries({ city }: { city: City }) {
  const linkClass = 'min-h-11 gap-3 pb-1 pt-1'
  return (
    <ul className="border-t border-border">
      {products.map((p) => (
        <li key={p.slug} className="grid items-center gap-x-8 gap-y-1 border-b border-border py-3 sm:grid-cols-[1fr_auto]">
          <Link href={productPath(p.slug)} className="font-serif text-2xl underline-offset-4 hover:underline">
            {p.name}
          </Link>
          <div className="flex items-center gap-8">
            <EnquiryLink as="text" intent="rent" product={p} city={city} location={`city-list:${city.slug}:${p.slug}`} className={linkClass}>
              <span className="sr-only">{`${p.name}: `}</span>Rent in {city.name}
            </EnquiryLink>
            <EnquiryLink as="text" intent="purchase" product={p} city={city} location={`city-list:${city.slug}:${p.slug}`} className={linkClass}>
              <span className="sr-only">{`${p.name}: `}</span>Buy
            </EnquiryLink>
          </div>
        </li>
      ))}
    </ul>
  )
}
