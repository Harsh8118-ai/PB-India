'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

export function NavLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const pathname = usePathname()
  const active = href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn('rounded-full px-4 py-2 text-sm transition-colors hover:bg-secondary', active ? 'font-semibold text-olive-deep' : 'text-foreground/80', className)}
    >
      {children}
    </Link>
  )
}
