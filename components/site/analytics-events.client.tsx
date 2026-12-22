'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/track'

/**
 * Delegated click tracking. Any element with `data-track="event_name"` (and
 * optional `data-track-location`) reports an event. No personal data is sent.
 * Mounted only when analytics is configured.
 */
export function AnalyticsEvents() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = (e.target as Element | null)?.closest<HTMLElement>('[data-track]')
      const event = target?.dataset.track
      if (!target || !event) return
      trackEvent(event, { location: target.dataset.trackLocation ?? 'unknown', destination: target.getAttribute('href') ?? undefined })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
