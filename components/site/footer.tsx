import Link from 'next/link'
import { Logo } from './logo'
import { booths, cities, purchaseLinks, services, WHATSAPP_URL } from '@/lib/site-data'

const socials = [
  { name: 'Instagram', href: 'https://instagram.com' },
  { name: 'Facebook', href: 'https://facebook.com' },
  { name: 'YouTube', href: 'https://youtube.com' },
  { name: 'LinkedIn', href: 'https://linkedin.com' },
]

export function SiteFooter() {
  const columns = [
    { title: 'Explore Booths', links: booths.map((b) => ({ href: `/booths/${b.slug}`, name: b.name })) },
    { title: 'Rental Services', links: services.map((s) => ({ href: `/rent#${s.id}`, name: s.name })) },
    { title: 'Purchase', links: purchaseLinks.map((p) => ({ href: p.href, name: p.name })) },
    {
      title: 'Locations',
      links: [...cities.map((c) => ({ href: `/locations#${c.id}`, name: c.name })), { href: '/locations#other-cities', name: 'Other Cities' }],
    },
  ]

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-12 lg:py-20">
        <div className="flex flex-col gap-6 lg:col-span-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            A destination for discovering, renting and purchasing photo booth experiences across India.
          </p>
          <div className="flex flex-col gap-2 text-sm">
            <p className="eyebrow">Contact</p>
            <Link href="/enquire" className="hover:text-olive-deep">
              Send an enquiry
            </Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-olive-deep">
              Message on WhatsApp
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:col-span-8">
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <p className="eyebrow">{col.title}</p>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-foreground/80 transition-colors hover:text-foreground">
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
          <p>{`© ${new Date().getFullYear()} Photo Booth India. All rights reserved.`}</p>
          <ul className="flex flex-wrap gap-5">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="uppercase tracking-[0.18em] hover:text-foreground">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
