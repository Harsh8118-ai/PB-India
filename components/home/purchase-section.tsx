import Image from 'next/image'
import { CtaLink } from '@/components/site/cta'

const points = ['Find the right format for your market', 'Speak with a dedicated purchase advisor', 'Build a business with lasting appeal']

export function PurchaseSection() {
  return (
    <section id="purchase" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-12 lg:gap-16 lg:py-0">
      <div className="relative aspect-[4/5] overflow-hidden rounded-tl-[6rem] bg-muted lg:col-span-6 lg:aspect-auto lg:min-h-[52rem] lg:rounded-tl-[9rem]">
        <Image
          src="/images/purchase.png"
          alt="Studio photograph of an ivory photo booth kiosk with camera, ring light and touchscreen beside a printer"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col justify-center gap-8 lg:col-span-6 lg:py-24 lg:pl-8">
        <p className="eyebrow">Own the opportunity</p>
        <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
          Turn good moments into a <em className="text-olive">great business.</em>
        </h2>
        <p className="max-w-lg text-sm leading-loose text-muted-foreground">
          For photographers, event professionals and first-time founders. Explore booths available to purchase and get guidance
          from selection to setup.
        </p>
        <ol className="flex flex-col border-t border-border">
          {points.map((p, i) => (
            <li key={p} className="flex items-center gap-6 border-b border-border py-5 text-sm">
              <span className="text-[11px] text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
              {p}
            </li>
          ))}
        </ol>
        <CtaLink href="/purchase" className="mt-2 self-start">
          Explore purchase
        </CtaLink>
      </div>
    </section>
  )
}
