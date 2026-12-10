import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'outline' | 'purchase' | 'light'

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/85',
  outline: 'border border-foreground text-foreground hover:bg-foreground hover:text-background',
  purchase: 'bg-primary text-primary-foreground hover:bg-primary/85',
  light: 'bg-background text-foreground hover:bg-secondary',
}

export function CtaLink({
  href,
  children,
  variant = 'primary',
  className,
  arrow,
}: {
  href: string
  children: React.ReactNode
  variant?: Variant
  className?: string
  arrow?: boolean
}) {
  const showArrow = arrow ?? variant !== 'outline'
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex min-h-12 items-center justify-center gap-5 px-6 text-xs font-medium uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        variants[variant],
        className,
      )}
    >
      {children}
      {showArrow && <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />}
    </Link>
  )
}

export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center gap-7 self-start border-b border-current pb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-olive-deep',
        className,
      )}
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} aria-hidden="true" />
    </Link>
  )
}

export function ArrowBadge({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-12 items-center justify-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:rotate-45',
        className,
      )}
    >
      <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
      </svg>
    </span>
  )
}
