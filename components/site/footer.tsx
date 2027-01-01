import Link from 'next/link'
import { Logo } from './logo'
import { IllustrationNote } from './media-frame'
import { products, productPath } from '@/data/products'
import { cities, cityPath } from '@/data/cities'
import { footerLinks } from '@/data/navigation'
import { getContactEmail, getSocialLinks, getTelUrl, getWhatsAppUrl, siteConfig } from '@/lib/site-config'
import { buildEnquiryMessage } from '@/lib/whatsapp'

function FooterList({ title, links, collapsible = false }: { title: string; links: { href: string; label: string }[]; collapsible?: boolean }) {
  const list = (
    <ul className="flex flex-col text-sm">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} prefetch={false} className="inline-flex min-h-11 items-center text-foreground/80 underline-offset-4 hover:text-foreground hover:underline md:min-h-8">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  )

  // Native disclosures avoid JS and preserve a single server-rendered link list.
  if (collapsible) {
    return (
      <details className="group rounded-md border border-border px-3 md:px-4">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 font-sans text-sm font-semibold marker:content-none [&::-webkit-details-marker]:hidden">
          {title}
          <span aria-hidden="true" className="text-lg text-olive-deep transition-transform group-open:rotate-45">+</span>
        </summary>
        <div className="border-t border-border pb-2 pt-1">{list}</div>
      </details>
    )
  }

  return (
    <div className="flex flex-col gap-1 md:gap-4">
      <h2 className="font-sans text-sm font-semibold text-olive-deep md:uppercase md:tracking-[0.14em]">{title}</h2>
      {list}
    </div>
  )
}

export function Footer() {
  const email = getContactEmail()
  const tel = getTelUrl()
  const whatsapp = getWhatsAppUrl(buildEnquiryMessage({ intent: 'general' }))
  const socials = getSocialLinks()

  return (
    <footer className="mt-10 border-t border-border bg-card md:mt-24">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-5 md:gap-12 md:px-8 md:py-16 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-3 md:gap-6 lg:col-span-4">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Photo booth experiences, rentals and equipment across India. Based in {siteConfig.baseLocation}.
          </p>
          <ul className="flex flex-col text-sm">
            {whatsapp && (
              <li>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center md:min-h-8 underline-offset-4 hover:underline" data-track="whatsapp_click" data-track-location="footer">
                  WhatsApp us
                </a>
              </li>
            )}
            {tel && (
              <li>
                <a href={tel} className="inline-flex min-h-11 items-center md:min-h-8 underline-offset-4 hover:underline" data-track="phone_click" data-track-location="footer">
                  Call us
                </a>
              </li>
            )}
            {email && (
              <li>
                <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center md:min-h-8 underline-offset-4 hover:underline" data-track="email_click" data-track-location="footer">
                  {email}
                </a>
              </li>
            )}
            {!whatsapp && !tel && !email && (
              <li>
                <Link href="/contact" className="inline-flex min-h-11 items-center md:min-h-8 underline-offset-4 hover:underline">
                  Send an enquiry
                </Link>
              </li>
            )}
          </ul>
          {socials.length > 0 && (
            <ul className="flex flex-wrap gap-x-5 text-sm">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer me" className="inline-flex min-h-11 items-center md:min-h-8 text-olive-deep underline-offset-4 hover:underline" aria-label={`${siteConfig.name} on ${s.name}`}>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="grid grid-cols-1 items-start gap-3 min-[375px]:grid-cols-2 md:gap-6 lg:col-span-8 lg:grid-cols-4">
          <FooterList title="Explore" links={footerLinks.explore} />
          <FooterList title="Company" links={footerLinks.company} />
          <FooterList title="Photo booths" collapsible links={products.map((p) => ({ href: productPath(p.slug), label: p.name }))} />
          <FooterList title="Locations" collapsible links={cities.map((c) => ({ href: cityPath(c.slug), label: c.name }))} />
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 sm:px-5 md:px-8 md:py-6">
          <IllustrationNote />
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
