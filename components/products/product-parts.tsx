import type { SpecStatus } from '@/types/product'
import { cn } from '@/lib/utils'

/** "Standard" / "Optional" badge used in specification lists. */
export function SpecBadge({ status }: { status: SpecStatus }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em]',
        status === 'standard' ? 'bg-olive-soft text-foreground' : 'border border-foreground/40 text-foreground',
      )}
    >
      {status === 'standard' ? 'Standard' : 'Optional'}
    </span>
  )
}

/** Titled dash list used in the rent and buy panels. */
export function ChecklistBlock({ title, items, tone }: { title: string; items: string[]; tone: 'dark' | 'light' }) {
  return (
    <div>
      <h3 className={`mb-3 text-xs font-semibold uppercase tracking-[0.18em] ${tone === 'dark' ? 'text-olive-soft' : 'text-olive-deep'}`}>{title}</h3>
      <ul className="flex flex-col gap-2 text-sm leading-relaxed">
        {items.map((i) => (
          <li key={i} className="flex gap-3">
            <span aria-hidden="true" className={tone === 'dark' ? 'text-olive-soft' : 'text-olive-deep'}>
              —
            </span>
            {i}
          </li>
        ))}
      </ul>
    </div>
  )
}
