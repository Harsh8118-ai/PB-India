import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export type TrackProps = { event: string; location?: string; intent?: string; city?: string; booth?: string; channel?: string; eventType?: string }

function trackAttrs(track?: TrackProps) {
  if (!track) return {}
  return { 'data-track': track.event, 'data-track-location': track.location, 'data-track-intent': track.intent, 'data-track-city': track.city, 'data-track-booth': track.booth, 'data-track-channel': track.channel, 'data-track-event-type': track.eventType }
}

const variants = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/85',
  outline: 'border border-foreground text-foreground hover:bg-foreground hover:text-background',
  light: 'bg-background text-foreground hover:bg-secondary',
  'outline-light': 'border border-background/60 text-background hover:bg-background hover:text-foreground',
  purchase: 'bg-olive-deep text-background hover:bg-foreground',
} as const

export function CtaLink({
  href,
  children,
  variant = 'primary',
  arrow,
  size = 'md',
  className,
  track,
  external = false,
  prefetch,
}: {
  href: string
  children: React.ReactNode
  variant?: keyof typeof variants
  arrow?: boolean
  size?: 'sm' | 'md'
  className?: string
  track?: TrackProps
  /** Opens in a new tab (used for WhatsApp links). */
  external?: boolean
  /** Disable automatic prefetch for conversion-only URLs where useful. */
  prefetch?: boolean
}) {
  const showArrow = arrow ?? variant !== 'outline'
  const Tag = external ? 'a' : Link
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : { prefetch }
  return (
    <Tag
      href={href}
      {...externalProps}
      className={cn(
        'inline-flex items-center justify-center text-xs font-medium uppercase tracking-[0.14em] transition-colors',
        size === 'md' ? 'min-h-12 gap-5 px-6' : 'min-h-10 gap-3 px-5',
        variants[variant],
        className,
      )}
      {...trackAttrs(track)}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
      {showArrow && <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />}
    </Tag>
  )
}

export function TextLink({ href, children, className, track, external = false }: { href: string; children: React.ReactNode; className?: string; track?: TrackProps; external?: boolean }) {
  const Tag = external ? 'a' : Link
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <Tag
      href={href}
      {...externalProps}
      className={cn('group inline-flex items-center gap-7 self-start border-b border-current pb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-olive-deep', className)}
      {...trackAttrs(track)}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} aria-hidden="true" />
    </Tag>
  )
}

/** Round arrow badge used on image cards. Parent must have the `group` class. */
export function ArrowBadge({ className, tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-12 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45',
        tone === 'light' ? 'bg-background text-foreground' : 'border border-background/50 text-background',
        className,
      )}
    >
      <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
      </svg>
    </span>
  )
}
