type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[]; gtag?: (...args: unknown[]) => void }

/**
 * Client-side event helper. Safe to call when analytics is not configured
 * (it only pushes to an in-memory dataLayer). Never pass personal data.
 */
export function trackEvent(event: string, params: Record<string, string | undefined> = {}) {
  if (typeof window === 'undefined') return
  const w = window as DataLayerWindow
  if (typeof w.gtag === 'function') {
    w.gtag('event', event, params)
    return
  }
  w.dataLayer = w.dataLayer ?? []
  w.dataLayer.push({ event, ...params })
}
