import Link from 'next/link'
import { cn } from '@/lib/utils'

export function LogoSymbol({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn('size-8 shrink-0', className)}>
      <rect width="32" height="32" rx="7" className="fill-foreground" />
      <rect x="9" y="5" width="14" height="22" rx="2" fill="none" strokeWidth="1.8" className="stroke-background" />
      <line x1="9" y1="12.3" x2="23" y2="12.3" strokeWidth="1.4" className="stroke-background" />
      <line x1="9" y1="19.7" x2="23" y2="19.7" strokeWidth="1.4" className="stroke-background" />
      <circle cx="16" cy="16" r="2.2" className="fill-olive" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn('legacy-type flex items-center gap-3 font-sans', className)} aria-label="Photo Booth India home">
      <LogoSymbol />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-xl font-semibold tracking-wide text-foreground">PHOTO BOOTH</span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.42em] text-olive-deep">India</span>
      </span>
    </Link>
  )
}
