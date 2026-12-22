import { CtaLink } from '@/components/site/cta'
import { MediaFrame } from '@/components/site/media-frame'
import { images } from '@/data/images'

const points = ['Find the right format for your market', 'Compare standard and optional configuration', 'Build a business with lasting appeal']

export function PurchaseSection() {
  return (
    <section id="purchase" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-12 lg:gap-16 lg:py-0">
      <MediaFrame image={images.purchase} sizes="(min-width: 1024px) 50vw, 100vw" showTag className="aspect-[4/5] rounded-tl-[6rem] lg:col-span-6 lg:aspect-auto lg:min-h-[52rem] lg:rounded-tl-[9rem]" />
      <div className="flex flex-col justify-center gap-8 lg:col-span-6 lg:py-24 lg:pl-8">
        <p className="eyebrow">Own the opportunity</p>
        <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
          Turn good moments into a <em className="text-olive">great business.</em>
        </h2>
        <p className="max-w-lg text-sm leading-loose text-muted-foreground">
          For photographers, event professionals and first-time founders. Explore booths available to purchase and review the proposed configuration for each.
        </p>
        <ol className="flex flex-col border-t border-border">
          {points.map((p, i) => (
            <li key={p} className="flex items-center gap-6 border-b border-border py-5 text-sm">
              <span className="text-[11px] text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
              {p}
            </li>
          ))}
        </ol>
        <CtaLink href="/purchase" className="mt-2 self-start" track={{ event: 'explore_purchase_click', location: 'home-purchase' }}>
          Explore purchase
        </CtaLink>
      </div>
    </section>
  )
}
