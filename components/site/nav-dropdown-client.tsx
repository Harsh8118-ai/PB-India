'use client'

import { useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { NavLink } from './nav-link-client'

/**
 * Desktop dropdown. Holds only open/closed state; the panel content is
 * server-rendered and passed in as children.
 * Keyboard: the chevron button toggles; Escape closes and returns focus;
 * focus leaving the menu closes it.
 */
export function NavDropdown({ label, href, id, children }: { label: string; href: string; id: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLLIElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  return (
    <li
      ref={rootRef}
      className="flex h-full items-center"
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setOpen(true)
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          buttonRef.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node | null)) {
          setOpen(false)
        }
      }}
    >
      <div className="flex items-center">
        <NavLink href={href} className="pr-1">
          {label}
        </NavLink>
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label={`${label} menu`}
          onClick={() => setOpen((o) => !o)}
          className="-ml-1 flex size-8 items-center justify-center rounded-full transition-colors hover:bg-secondary"
        >
          <ChevronDown className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
      <div
        id={id}
        inert={!open}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a')) setOpen(false)
        }}
        className={`absolute inset-x-0 top-full border-b border-border bg-card shadow-[0_24px_40px_-24px_rgba(38,38,34,0.24)] transition-opacity duration-150 ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
      >
        {children}
      </div>
    </li>
  )
}
