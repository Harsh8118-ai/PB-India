import Link from 'next/link'
import { Logo } from './logo'
import { IllustrationNote } from './media-frame'
import { products, productPath } from '@/data/products'
import { cities, cityPath } from '@/data/cities'
import { footerLinks } from '@/data/navigation'
import { getContactEmail, getSocialLinks, getTelUrl, getWhatsAppUrl, siteConfig } from '@/lib/site-config'
import { buildEnquiryMessage } from '@/lib/whatsapp'

function FooterList({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="eyebrow">{title}</h2>
      <ul className="flex flex-col text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-flex min-h-8 items-center text-foreground/80 underline-offset-4 hover:text-foreground hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  const email = getContactEmail()
  const tel = getTelUrl()
  const whatsapp = getWhatsAppUrl(buildEnquiryMessage({ intent: 'general' }))
  const socials = getSocialLinks()

  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-4">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Photo booth experiences, rentals and equipment across India. Based in {siteConfig.baseLocation}.
          </p>
          <ul className="flex flex-col text-sm">
            {whatsapp && (
              <li>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-8 items-center underline-offset-4 hover:underline" data-track="whatsapp_click" data-track-location="footer">
                  WhatsApp us
                </a>
              </li>
            )}
            {tel && (
              <li>
                <a href={tel} className="inline-flex min-h-8 items-center underline-offset-4 hover:underline" data-track="phone_click" data-track-location="footer">
                  Call us
                </a>
              </li>
            )}
            {email && (
              <li>
                <a href={`mailto:${email}`} className="inline-flex min-h-8 items-center underline-offset-4 hover:underline" data-track="email_click" data-track-location="footer">
                  {email}
                </a>
              </li>
            )}
            {!whatsapp && !tel && !email && (
              <li>
                <Link href="/contact" className="inline-flex min-h-8 items-center underline-offset-4 hover:underline">
                  Send an enquiry
                </Link>
              </li>
            )}
          </ul>
          {socials.length > 0 && (
            <ul className="flex flex-wrap gap-x-5 text-sm">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer me" className="inline-flex min-h-8 items-center text-olive-deep underline-offset-4 hover:underline" aria-label={`${siteConfig.name} on ${s.name}`}>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
          <FooterList title="Explore" links={footerLinks.explore} />
          <FooterList title="Photo booths" links={products.map((p) => ({ href: productPath(p.slug), label: p.name }))} />
          <FooterList title="Locations" links={cities.map((c) => ({ href: cityPath(c.slug), label: c.name }))} />
          <FooterList title="Company" links={footerLinks.company} />
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 md:px-8">
          <IllustrationNote />
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
