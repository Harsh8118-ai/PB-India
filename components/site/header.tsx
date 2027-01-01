import Link from 'next/link'
import { products, productPath } from '@/data/products'
import { cities, cityPath } from '@/data/cities'
import { primaryNav } from '@/data/navigation'
import { Logo } from './logo'
import { EnquiryLink } from './enquiry-link'
import { NavLink } from './nav-link-client'
import { NavDropdown } from './nav-dropdown-client'
import { MobileMenuShell } from './mobile-menu-client'

function ProductsPanel() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-8 py-10 lg:grid-cols-12">
      <div className="flex flex-col gap-4 lg:col-span-3">
        <p className="eyebrow">Photo booths</p>

        <p className="text-sm leading-relaxed text-muted-foreground">
          Explore photo booth experiences available to rent or buy.
        </p>

        <Link
          href="/products"
          className="self-start border-b border-olive-deep pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-olive-deep transition-colors hover:text-foreground"
        >
          View all booths
        </Link>
      </div>

      <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
        {products.map((p) => (
          <li key={p.slug}>
            <Link
              href={productPath(p.slug)}
              className="flex flex-col gap-1.5 rounded-lg px-4 py-3 transition-colors hover:bg-secondary"
            >
              <span className="font-sans text-base font-semibold leading-snug">
                {p.name}
              </span>

              <span className="text-xs leading-relaxed text-muted-foreground">
                {p.kicker}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function LocationsPanel() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-8 py-10 lg:grid-cols-12">
      <div className="flex flex-col gap-4 lg:col-span-3">
        <p className="eyebrow">Locations</p>

        <p className="text-sm leading-relaxed text-muted-foreground">
          Explore our service locations across India.
        </p>

        <Link
          href="/locations"
          className="self-start border-b border-olive-deep pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-olive-deep transition-colors hover:text-foreground"
        >
          View all locations
        </Link>
      </div>

      <ul className="grid gap-x-5 gap-y-1 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-5">
        {cities.map((c) => (
          <li key={c.slug}>
            <Link
              href={cityPath(c.slug)}
              className="flex min-h-11 items-center rounded-lg px-3 py-2.5 font-sans text-sm font-medium transition-colors hover:bg-secondary"
            >
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function MobileLinks() {
  const linkClass =
    'block border-b border-border py-4 font-sans text-lg font-medium transition-colors hover:text-olive-deep'

  const subClass =
    'flex min-h-11 items-center rounded-md px-3 text-sm text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground'

  return (
    <nav aria-label="Mobile navigation" className="flex flex-col">
      {primaryNav.map((item) => {
        if ('menu' in item) {
          const list =
            item.menu === 'products'
              ? products.map((p) => ({
                href: productPath(p.slug),
                label: p.name,
              }))
              : cities.map((c) => ({
                href: cityPath(c.slug),
                label: c.name,
              }))

          return (
            <details
              key={item.href}
              className="group border-b border-border"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-sans text-lg font-medium marker:content-none [&::-webkit-details-marker]:hidden">
                {item.label}

                <span
                  aria-hidden="true"
                  className="text-xl transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>

              <ul className="mb-4 rounded-lg bg-secondary/50 p-2">
                <li>
                  <Link
                    href={item.href}
                    className={`${subClass} font-semibold text-olive-deep`}
                  >
                    All {item.label.toLowerCase()}
                  </Link>
                </li>

                {list.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={subClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          )
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            className={linkClass}
          >
            {item.label}
          </Link>
        )
      })}

      <div className="mt-6 flex flex-col gap-3 pb-6">
        <Link href="/pricing" prefetch={false} className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-4 text-sm font-semibold text-foreground" data-track="pricing_click" data-track-location="mobile-menu" data-track-intent="rent">
          Check pricing
        </Link>
        <EnquiryLink
          intent="rent"
          location="mobile-menu"
        >
          Rent for an event
        </EnquiryLink>

        <EnquiryLink
          intent="purchase"
          variant="outline"
          location="mobile-menu"
        >
          Enquire to buy
        </EnquiryLink>
      </div>
    </nav>
  )
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-5 xl:gap-6 xl:px-8">

        {/* Brand logo */}
        <div className="shrink-0">
          <Logo />
        </div>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden h-full xl:block"
        >
          <ul className="flex h-full items-center gap-0.5 whitespace-nowrap">
            {primaryNav.map((item) =>
              'menu' in item ? (
                <NavDropdown
                  key={item.href}
                  label={item.label}
                  href={item.href}
                  id={`menu-${item.menu}`}
                >
                  {item.menu === 'products' ? (
                    <ProductsPanel />
                  ) : (
                    <LocationsPanel />
                  )}
                </NavDropdown>
              ) : (
                <li key={item.href}>
                  <NavLink href={item.href}>
                    {item.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        {/* Header actions */}
        <div className="flex shrink-0 items-center gap-3">
          <EnquiryLink
            size="sm"
            arrow={false}
            className="hidden whitespace-nowrap rounded-full md:inline-flex"
            location="header"
          >
            Enquire now
          </EnquiryLink>

          <MobileMenuShell>
            <MobileLinks />
          </MobileMenuShell>
        </div>

      </div>
    </header>
  )
}