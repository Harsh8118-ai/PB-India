import Link from 'next/link'

/**
 * PLACEHOLDER logo: an "IB" monogram in ivory on charcoal plus a wordmark.
 * Replace the <svg> (or swap in an <Image>) once the final logo is supplied.
 */
export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const light = tone === 'light'
  return (
    <Link href="/" className="group inline-flex items-center gap-3">
      <svg viewBox="0 0 48 48" className="size-10 shrink-0" aria-hidden="true" focusable="false">
        <rect width="48" height="48" rx="10" fill={light ? '#f7f6f1' : '#262622'} />
        <text x="24" y="31" textAnchor="middle" fontSize="22" fill={light ? '#262622' : '#f7f6f1'} className="font-serif" style={{ letterSpacing: '0.02em' }}>
          IB
        </text>
        <circle cx="38" cy="10" r="2.2" fill="#7a7f63" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-2xl uppercase tracking-[0.12em] ${light ? 'text-background' : 'text-foreground'}`}>Indian Booths</span>
        <span className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.3em] ${light ? 'text-olive-soft' : 'text-olive-deep'}`}>Photo booths · India</span>
      </span>
    </Link>
  )
}
