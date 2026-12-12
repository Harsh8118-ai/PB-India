
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import type { ReactNode } from 'react'

import { Logo } from './logo'
import { booths, cities, purchaseLinks, services } from '@/lib/site-data'
import { cn } from '@/lib/utils'

type MenuKey = 'booths' | 'services' | 'purchase' | 'locations'

const menuItems: { key: MenuKey; label: string }[] = [
  { key: 'booths', label: 'Explore Booths' },
  { key: 'services', label: 'Services' },
  { key: 'purchase', label: 'Purchase' },
  { key: 'locations', label: 'Locations' },
]

function isPathActive(pathname: string, href: string) {
  const path = href.split('#')[0]

  if (!path || path === '/') {
    return pathname === '/'
  }

  return pathname === path || pathname.startsWith(`${path}/`)
}

export function SiteHeader() {
  const pathname = usePathname()

  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  const activeMenu: MenuKey | null = pathname.startsWith('/booths')
    ? 'booths'
    : pathname.startsWith('/rent')
      ? 'services'
      : pathname.startsWith('/purchase')
        ? 'purchase'
        : pathname.startsWith('/locations')
          ? 'locations'
          : null

  // Close navigation after changing pages.
  useEffect(() => {
    setOpenMenu(null)
    setMobileOpen(false)
  }, [pathname])

  // Prevent background scrolling while the mobile menu is open.
  useEffect(() => {
    if (!mobileOpen) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [mobileOpen])

  return (
    <>
      {/* ================================================
          MAIN HEADER
      ================================================ */}

      <header className="legacy-type sticky top-0 z-50 border-b border-border bg-background/95 font-sans backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 md:gap-6 md:px-8">

          {/* LOGO */}

          <Logo className="shrink-0" />

          {/* ================================================
              DESKTOP NAVIGATION
          ================================================ */}

          <nav
            aria-label="Main navigation"
            className="hidden h-full items-center lg:flex"
            onMouseLeave={() => setOpenMenu(null)}
          >
            <ul className="flex h-full items-center gap-0.5">

              {/* HOME */}

              <li className="flex h-full items-center">
                <NavLink href="/" active={pathname === '/'}>
                  Home
                </NavLink>
              </li>

              {/* DROPDOWN MENUS */}

              {menuItems.map((item) => {
                const isOpen = openMenu === item.key
                const isActive = activeMenu === item.key

                return (
                  <li
                    key={item.key}
                    className="flex h-full items-center"
                    onMouseEnter={() => setOpenMenu(item.key)}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls="desktop-mega-menu"
                      onClick={() =>
                        setOpenMenu(isOpen ? null : item.key)
                      }
                      className={cn(
                        'group flex min-h-11 items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-2',
                        isOpen || isActive
                          ? 'bg-secondary/70 text-foreground'
                          : 'text-foreground/75 hover:bg-secondary/50 hover:text-foreground',
                      )}
                    >
                      {item.label}

                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          'size-3.5 transition-transform duration-200',
                          isOpen && 'rotate-180',
                        )}
                      />
                    </button>
                  </li>
                )
              })}

              {/* CONTACT */}

              <li className="flex h-full items-center">
                <NavLink
                  href="/enquire"
                  active={pathname.startsWith('/enquire')}
                >
                  Contact
                </NavLink>
              </li>
            </ul>

            {/* ================================================
                MEGA MENU
            ================================================ */}

            <div
              id="desktop-mega-menu"
              aria-label="Navigation submenu"
              aria-hidden={!openMenu}
              className={cn(
                'absolute inset-x-0 top-full border-b border-border bg-card shadow-[0_18px_40px_-24px_rgba(38,38,34,0.24)]',
                'transition-[opacity,transform,visibility] duration-200 ease-out',
                openMenu
                  ? 'visible translate-y-0 opacity-100'
                  : 'invisible pointer-events-none -translate-y-2 opacity-0',
              )}
            >
              <div className="mx-auto max-w-7xl px-5 py-9 md:px-8 lg:py-11">

                {openMenu === 'booths' && (
                  <BoothsMenu pathname={pathname} />
                )}

                {openMenu === 'services' && (
                  <ServicesMenu pathname={pathname} />
                )}

                {openMenu === 'purchase' && (
                  <PurchaseMenu pathname={pathname} />
                )}

                {openMenu === 'locations' && (
                  <LocationsMenu pathname={pathname} />
                )}

              </div>
            </div>
          </nav>

          {/* ================================================
              HEADER ACTIONS
          ================================================ */}

          <div className="flex shrink-0 items-center gap-3">

            {/* DESKTOP CTA */}

            <Link
              href="/enquire"
              className={cn(
                'hidden min-h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground',
                'transition-colors duration-200 hover:bg-olive-deep',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-2',
                'sm:inline-flex',
              )}
            >
              Enquire Now
            </Link>

            {/* MOBILE MENU BUTTON */}

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((previous) => !previous)}
              className={cn(
                'inline-flex size-11 items-center justify-center rounded-full border border-border bg-background transition-colors',
                'hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-2',
                'lg:hidden',
              )}
            >
              {mobileOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>

          </div>
        </div>
      </header>

      {/* ================================================
          MOBILE NAVIGATION

          IMPORTANT:
          This is outside the sticky header.
          It prevents backdrop-filter from changing
          the fixed menu's positioning context.
      ================================================ */}

      <div
        id="mobile-menu"
        aria-hidden={!mobileOpen}
        className={cn(
          'fixed inset-x-0 top-20 bottom-0 z-60 overflow-y-auto overscroll-contain',
          'bg-background px-5 pb-10 pt-4 shadow-xl lg:hidden',
          'transition-[opacity,visibility] duration-200',
          mobileOpen
            ? 'visible opacity-100'
            : 'invisible pointer-events-none opacity-0',  
        )}
      >
        <MobileMenu />
      </div>
    </>
  )
}

// ======================================================
// REUSABLE NAVIGATION LINK
// ======================================================

function NavLink({
  href,
  active,
  children,
}: {
  href: string
  active: boolean
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex min-h-11 items-center rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-2',
        active
          ? 'bg-secondary/70 text-foreground'
          : 'text-foreground/75 hover:bg-secondary/50 hover:text-foreground',
      )}
    >
      {children}
    </Link>
  )
}

// ======================================================
// MEGA MENU HEADING
// ======================================================

function MenuHeading({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow mb-5">
      {children}
    </p>
  )
}

// ======================================================
// EXPLORE BOOTHS
// ======================================================

function BoothsMenu({ pathname }: { pathname: string }) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">

      <div className="flex flex-col gap-4 md:col-span-3">
        <MenuHeading>Explore Booths</MenuHeading>

        <p className="max-w-xs font-serif text-3xl leading-tight text-balance text-foreground">
          Six distinct ways to capture a moment.
        </p>

        <Link
          href="/booths"
          aria-current={pathname === '/booths' ? 'page' : undefined}
          className="mt-1 inline-flex w-fit items-center gap-2 text-sm font-semibold text-olive-deep underline decoration-olive underline-offset-4 transition-colors hover:text-foreground"
        >
          View all booths
        </Link>
      </div>

      <ul className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 md:col-span-9 md:grid-cols-3">
        {booths.map((booth) => {
          const href = `/booths/${booth.slug}`
          const active = isPathActive(pathname, href)

          return (
            <li key={booth.slug}>
              <Link
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group flex items-center gap-4 rounded-xl p-2 transition-colors duration-200',
                  'hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive',
                  active && 'bg-background',
                )}
              >
                <span className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={booth.image}
                    alt={booth.imageAlt}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </span>

                <span className="flex min-w-0 flex-col gap-1">
                  <span className="font-serif text-lg font-medium leading-tight text-foreground transition-colors group-hover:text-olive-deep">
                    {booth.name}
                  </span>

                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {booth.tagline}
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

// ======================================================
// RENTAL SERVICES
// ======================================================

function ServicesMenu({ pathname }: { pathname: string }) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">

      <div className="md:col-span-3">
        <MenuHeading>Rental Services</MenuHeading>

        <p className="max-w-xs font-serif text-3xl leading-tight text-balance text-foreground">
          Booths for every kind of occasion.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-9 md:grid-cols-4">
        {services.map((service) => (
          <li key={service.id}>
            <Link
              href={`/rent#${service.id}`}
              aria-current={pathname === '/rent' ? 'page' : undefined}
              className={cn(
                'group flex h-full flex-col gap-2 rounded-xl border border-border p-5 transition-colors duration-200',
                'hover:border-olive hover:bg-background',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive',
              )}
            >
              <span className="font-serif text-xl font-medium text-foreground transition-colors group-hover:text-olive-deep">
                {service.name}
              </span>

              <span className="text-sm leading-relaxed text-muted-foreground">
                {service.text}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

// ======================================================
// PURCHASE
// ======================================================

function PurchaseMenu({ pathname }: { pathname: string }) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">

      <div className="md:col-span-3">
        <MenuHeading>For Businesses</MenuHeading>

        <p className="max-w-xs font-serif text-3xl leading-tight text-balance text-foreground">
          Explore photo booth equipment.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-9 md:grid-cols-3">
        {purchaseLinks.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isPathActive(pathname, item.href) ? 'page' : undefined}
              className={cn(
                'group flex h-full flex-col gap-2 rounded-xl bg-olive-soft/60 p-5 transition-colors duration-200',
                'hover:bg-olive-soft',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive',
              )}
            >
              <span className="font-serif text-xl font-medium text-foreground transition-colors group-hover:text-olive-deep">
                {item.name}
              </span>

              <span className="text-sm leading-relaxed text-muted-foreground">
                {item.text}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

// ======================================================
// LOCATIONS
// ======================================================

function LocationsMenu({ pathname }: { pathname: string }) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">

      <div className="md:col-span-3">
        <MenuHeading>Locations</MenuHeading>

        <p className="max-w-xs font-serif text-3xl leading-tight text-balance text-foreground">
          Experiences across India.
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-x-5 gap-y-2 sm:grid-cols-3 md:col-span-9 md:grid-cols-4">
        {cities.map((city) => (
          <li key={city.id}>
            <Link
              href={`/locations#${city.id}`}
              aria-current={pathname === '/locations' ? 'location' : undefined}
              className={cn(
                'block rounded-lg py-2 font-serif text-xl text-foreground transition-colors duration-200',
                'hover:text-olive-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive',
              )}
            >
              {city.name}
            </Link>
          </li>
        ))}

        <li>
          <Link
            href="/locations#other-cities"
            className="block rounded-lg py-2 font-serif text-xl italic text-muted-foreground transition-colors duration-200 hover:text-olive-deep"
          >
            Other Indian Cities
          </Link>
        </li>
      </ul>
    </div>
  )
}

// ======================================================
// MOBILE NAVIGATION
// ======================================================

function MobileMenu() {
  const pathname = usePathname()

  const groups = [
    {
      label: 'Explore Booths',
      links: [
        ...booths.map((booth) => ({
          href: `/booths/${booth.slug}`,
          name: booth.name,
        })),
        {
          href: '/booths',
          name: 'View all booths',
        },
      ],
    },
    {
      label: 'Services',
      links: services.map((service) => ({
        href: `/rent#${service.id}`,
        name: service.name,
      })),
    },
    {
      label: 'Purchase',
      links: purchaseLinks.map((item) => ({
        href: item.href,
        name: item.name,
      })),
    },
    {
      label: 'Locations',
      links: [
        ...cities.map((city) => ({
          href: `/locations#${city.id}`,
          name: city.name,
        })),
        {
          href: '/locations#other-cities',
          name: 'Other Indian Cities',
        },
      ],
    },
  ]

  return (
    <nav
      aria-label="Mobile navigation"
      className="mx-auto max-w-7xl"
    >
      <ul className="flex flex-col divide-y divide-border">

        {/* HOME */}

        <li>
          <MobileNavLink href="/" active={pathname === '/'}>
            Home
          </MobileNavLink>
        </li>

        {/* EXPANDABLE NAVIGATION GROUPS */}

        {groups.map((group) => {
          const isActive =
            (group.label === 'Explore Booths' && pathname.startsWith('/booths')) ||
            (group.label === 'Services' && pathname.startsWith('/rent')) ||
            (group.label === 'Purchase' && pathname.startsWith('/purchase')) ||
            (group.label === 'Locations' && pathname.startsWith('/locations'))

          return (
            <li key={group.label}>
              <details className="group" open={isActive}>
                <summary
                  className={cn(
                    'flex min-h-16 cursor-pointer list-none items-center justify-between py-4 font-serif text-2xl text-foreground',
                    '[&::-webkit-details-marker]:hidden',
                  )}
                >
                  {group.label}

                  <ChevronDown
                    aria-hidden="true"
                    className="size-5 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>

                <ul className="flex flex-col gap-1 pb-5 pl-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={
                          pathname === link.href.split('#')[0]
                            ? 'page'
                            : undefined
                        }
                        className={cn(
                          'block rounded-lg py-2.5 text-base transition-colors',
                          isPathActive(pathname, link.href)
                            ? 'font-semibold text-olive-deep'
                            : 'text-foreground/75 hover:text-foreground',
                        )}
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          )
        })}

        {/* CONTACT */}

        <li>
          <MobileNavLink
            href="/enquire"
            active={pathname.startsWith('/enquire')}
          >
            Contact
          </MobileNavLink>
        </li>

      </ul>

      {/* ENQUIRY CTA */}

      <Link
        href="/enquire"
        className={cn(
          'mt-6 flex min-h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground',
          'transition-colors duration-200 hover:bg-olive-deep',
        )}
      >
        Enquire Now
      </Link>

      <p className="mt-6 text-center text-xs tracking-wide text-muted-foreground">
        Discover. Experience. Celebrate.
      </p>
    </nav>
  )
}

// ======================================================
// MOBILE NAVIGATION LINK
// ======================================================

function MobileNavLink({
  href,
  active,
  children,
}: {
  href: string
  active: boolean
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex min-h-16 items-center py-4 font-serif text-2xl transition-colors duration-200',
        active
          ? 'text-olive-deep'
          : 'text-foreground hover:text-olive-deep',
      )}
    >
      {children}
    </Link>
  )
}
