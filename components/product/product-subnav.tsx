export function ProductSubnav({ purchasable }: { purchasable: boolean }) {
  const links = [
    { href: '#overview', name: 'Overview' },
    { href: '#features', name: 'Features' },
    { href: '#applications', name: 'Applications' },
    { href: '#gallery', name: 'Gallery' },
    { href: '#enquire', name: 'Rent' },
    ...(purchasable ? [{ href: '#purchase', name: 'Purchase' }] : []),
  ]
  return (
    <nav aria-label="On this page" className="sticky top-20 z-30 mt-12 border-y border-border bg-background/95 backdrop-blur-sm">
      <ul className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-5 md:px-8">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="block whitespace-nowrap py-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground">
              {l.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
