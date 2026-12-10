'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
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

export function SiteHeader() {
  const [open, setOpen] = useState<MenuKey | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const headerRef = useRef<HTMLElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setOpen(null)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(null)
        setMobileOpen(false)
      }
    }
    function onClick(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
  }, [mobileOpen])

  const openMenu = (key: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpen(key)
  }
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 120)
  }

  return (
    <header ref={headerRef} className="legacy-type sticky top-0 z-50 border-b border-border bg-background/95 font-sans backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block" onMouseLeave={scheduleClose}>
          <ul className="flex items-center gap-1">
            <li>
              <NavLink href="/" active={pathname === '/'}>
                Home
              </NavLink>
            </li>
            {menuItems.map((item) => (
              <li key={item.key} onMouseEnter={() => openMenu(item.key)}>
                <button
                  type="button"
                  aria-expanded={open === item.key}
                  aria-controls={`menu-${item.key}`}
                  onClick={() => setOpen(open === item.key ? null : item.key)}
                  className={cn(
                    'flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:text-foreground',
                    open === item.key ? 'text-foreground' : 'text-foreground/75',
                  )}
                >
                  {item.label}
                  <ChevronDown
                    className={cn('size-3.5 transition-transform duration-200', open === item.key && 'rotate-180')}
                    aria-hidden="true"
                  />
                </button>
              </li>
            ))}
            <li>
              <NavLink href="/enquire" active={pathname === '/enquire'}>
                Contact
              </NavLink>
            </li>
          </ul>

          <div
            onMouseEnter={() => open && openMenu(open)}
            className={cn(
              'absolute inset-x-0 top-full border-b border-border bg-card transition-[opacity,transform] duration-200',
              open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0',
            )}
          >
            <div className="mx-auto max-w-7xl px-8 py-10">
              {open === 'booths' && <BoothsMenu />}
              {open === 'services' && <ServicesMenu />}
              {open === 'purchase' && <PurchaseMenu />}
              {open === 'locations' && <LocationsMenu />}
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/enquire"
            className="hidden min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 sm:inline-flex"
          >
            Enquire Now
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {mobileOpen && <MobileMenu />}
    </header>
  )
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:text-foreground',
        active ? 'text-foreground' : 'text-foreground/75',
      )}
    >
      {children}
    </Link>
  )
}

function MenuHeading({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow mb-5">{children}</p>
}

function BoothsMenu() {
  return (
    <div id="menu-booths" className="grid grid-cols-12 gap-10">
      <div className="col-span-3 flex flex-col gap-4">
        <MenuHeading>Explore Booths</MenuHeading>
        <p className="font-serif text-3xl leading-tight text-balance">Six distinct ways to capture a moment.</p>
        <Link href="/booths" className="text-sm font-semibold underline decoration-olive underline-offset-4">
          View all booths
        </Link>
      </div>
      <ul className="col-span-9 grid grid-cols-3 gap-x-6 gap-y-6">
        {booths.map((b) => (
          <li key={b.slug}>
            <Link href={`/booths/${b.slug}`} className="group flex items-center gap-4">
              <span className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                <Image src={b.image} alt="" fill sizes="64px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
              </span>
              <span className="flex flex-col gap-1">
                <span className="font-serif text-lg font-medium leading-tight group-hover:text-olive-deep">{b.name}</span>
                <span className="text-xs leading-relaxed text-muted-foreground">{b.tagline}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ServicesMenu() {
  return (
    <div id="menu-services" className="grid grid-cols-12 gap-10">
      <div className="col-span-3">
        <MenuHeading>Rental Services</MenuHeading>
        <p className="font-serif text-3xl leading-tight text-balance">Booths for every kind of occasion.</p>
      </div>
      <ul className="col-span-9 grid grid-cols-4 gap-6">
        {services.map((s) => (
          <li key={s.id}>
            <Link href={`/rent#${s.id}`} className="group flex h-full flex-col gap-2 rounded-xl border border-border p-5 transition-colors hover:border-olive hover:bg-background">
              <span className="font-serif text-xl font-medium">{s.name}</span>
              <span className="text-sm leading-relaxed text-muted-foreground">{s.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PurchaseMenu() {
  return (
    <div id="menu-purchase" className="grid grid-cols-12 gap-10">
      <div className="col-span-3">
        <MenuHeading>For Businesses</MenuHeading>
        <p className="font-serif text-3xl leading-tight text-balance">Explore photo booth equipment.</p>
      </div>
      <ul className="col-span-9 grid grid-cols-3 gap-6">
        {purchaseLinks.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="group flex h-full flex-col gap-2 rounded-xl bg-olive-soft/60 p-5 transition-colors hover:bg-olive-soft">
              <span className="font-serif text-xl font-medium">{p.name}</span>
              <span className="text-sm leading-relaxed text-muted-foreground">{p.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function LocationsMenu() {
  return (
    <div id="menu-locations" className="grid grid-cols-12 gap-10">
      <div className="col-span-3">
        <MenuHeading>Locations</MenuHeading>
        <p className="font-serif text-3xl leading-tight text-balance">Experiences across India.</p>
      </div>
      <ul className="col-span-9 grid grid-cols-4 gap-x-6 gap-y-3">
        {cities.map((c) => (
          <li key={c.id}>
            <Link href={`/locations#${c.id}`} className="block py-2 font-serif text-2xl transition-colors hover:text-olive-deep">
              {c.name}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/locations#other-cities" className="block py-2 font-serif text-2xl italic text-muted-foreground transition-colors hover:text-olive-deep">
            Other Indian Cities
          </Link>
        </li>
      </ul>
    </div>
  )
}

function MobileMenu() {
  const groups = [
    { label: 'Explore Booths', links: [...booths.map((b) => ({ href: `/booths/${b.slug}`, name: b.name })), { href: '/booths', name: 'View all booths' }] },
    { label: 'Services', links: services.map((s) => ({ href: `/rent#${s.id}`, name: s.name })) },
    { label: 'Purchase', links: purchaseLinks.map((p) => ({ href: p.href, name: p.name })) },
    { label: 'Locations', links: [...cities.map((c) => ({ href: `/locations#${c.id}`, name: c.name })), { href: '/locations#other-cities', name: 'Other Indian Cities' }] },
  ]
  return (
    <nav id="mobile-menu" aria-label="Mobile" className="fixed inset-x-0 bottom-0 top-20 overflow-y-auto bg-background px-5 pb-10 lg:hidden">
      <ul className="flex flex-col divide-y divide-border">
        <li>
          <Link href="/" className="block py-5 font-serif text-2xl">
            Home
          </Link>
        </li>
        {groups.map((g) => (
          <li key={g.label}>
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between py-5 font-serif text-2xl [&::-webkit-details-marker]:hidden">
                {g.label}
                <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul className="flex flex-col gap-1 pb-5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block py-2 text-base text-foreground/80">
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </li>
        ))}
        <li>
          <Link href="/enquire" className="block py-5 font-serif text-2xl">
            Contact
          </Link>
        </li>
      </ul>
      <Link
        href="/enquire"
        className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
      >
        Enquire Now
      </Link>
    </nav>
  )
}
