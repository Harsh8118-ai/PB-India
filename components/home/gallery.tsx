import Image from 'next/image'

export function Gallery({
  title = 'Made for the moments between the moments',
  eyebrow = 'From recent celebrations',
}: {
  title?: string
  eyebrow?: string
}) {
  return (
    <section className="bg-secondary/60">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
        <div className="mb-14 flex flex-col gap-6">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="max-w-3xl font-serif text-5xl leading-[1.05] text-balance md:text-7xl">{title}</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-[1.75fr_1fr_1.25fr] md:grid-rows-[16rem_16rem_auto]">
          <Tile src="/images/gallery-1.png" alt="A bride and friends laughing over a fresh photo strip" className="aspect-[4/3] rounded-bl-[5rem] md:row-span-2 md:aspect-auto" sizes="(min-width: 768px) 45vw, 100vw" />
          <Tile src="/images/gallery-3.png" alt="A floral arch photo booth set at an outdoor garden party" className="aspect-[3/4] md:row-span-2 md:aspect-auto" sizes="(min-width: 768px) 25vw, 100vw" />
          <Tile src="/images/gallery-2.png" alt="A branded photo booth installation at a corporate convention" className="aspect-[3/2] md:aspect-auto" sizes="(min-width: 768px) 30vw, 100vw" />
          <Tile src="/images/gallery-4.png" alt="Three generations of a family posing together at a photo booth" className="aspect-[3/2] md:aspect-auto" sizes="(min-width: 768px) 30vw, 100vw" />
          <blockquote className="flex flex-col gap-4 bg-sage px-8 py-10 text-background md:px-10">
            <p className="font-serif text-3xl leading-snug text-pretty">
              {'"The best photographs happen when nobody is trying too hard."'}
            </p>
            <footer className="text-[11px] uppercase tracking-[0.22em]">The Photo Booth India way</footer>
          </blockquote>
        </div>
      </div>
    </section>
  )
}

function Tile({ src, alt, className, sizes }: { src: string; alt: string; className: string; sizes: string }) {
  return (
    <div className={`group relative overflow-hidden bg-muted ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
    </div>
  )
}
