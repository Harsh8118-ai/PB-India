/** A single pricing selector route; optional context is never a separate indexable page. */
export function pricingPath({ booth, city }: { booth?: string; city?: string } = {}): string {
  const params = new URLSearchParams()
  if (booth) params.set('booth', booth)
  if (city) params.set('city', city)
  const query = params.toString()
  return query ? `/pricing?${query}` : '/pricing'
}
