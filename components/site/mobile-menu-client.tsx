'use client'

import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

export function MobileMenuShell({
  children,
}: {
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    panelRef.current
      ?.querySelector<HTMLElement>('a, button, summary')
      ?.focus()

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
        buttonRef.current?.focus()
        return
      }

      if (e.key !== 'Tab') return
      const visibleLinks = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), summary') ?? [],
      ).filter((item) => item.getClientRects().length > 0 && !item.closest('[inert]'))

      const focusable = [buttonRef.current, ...visibleLinks].filter(
        (item): item is HTMLElement => Boolean(item),
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return

      const active = document.activeElement
      if (e.shiftKey && (active === first || !focusable.includes(active as HTMLElement))) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (active === last || !focusable.includes(active as HTMLElement))) {
        e.preventDefault()
        first.focus()
      }
    }

    const desktop = window.matchMedia('(min-width: 1280px)')

    function onChange() {
      if (desktop.matches) setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onChange)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onChange)
    }
  }, [open])

  return (
    <div className="xl:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((o) => !o)}
        className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border transition-colors hover:bg-secondary"
      >
        {open ? (
          <X
            className="size-5"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        ) : (
          <Menu
            className="size-5"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        )}
      </button>

      <div
        ref={panelRef}
        id="mobile-menu"
        inert={!open}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a')) {
            setOpen(false)
          }
        }}
        className={`fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto overscroll-contain bg-background px-5 py-6 transition-opacity duration-150 ${
          open
            ? 'visible opacity-100'
            : 'invisible opacity-0'
        }`}
      >
        {children}
      </div>
    </div>
  )
}