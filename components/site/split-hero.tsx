import { Breadcrumbs } from './breadcrumbs'
import { MediaFrame } from './media-frame'
import type { Crumb } from '@/lib/structured-data'
import type { SiteImage } from '@/types/product'

/** Split hero used by city pages: copy on the left, image flush to the right edge with a large rounded top-left corner. */
export function SplitHero({ crumbs, eyebrow, title, text, image, imageLabel, children }: { crumbs: Crumb[]; eyebrow: string; title: React.ReactNode; text: string; image: SiteImage | null; imageLabel: string; children?: React.ReactNode }) {
  return (
    <section className="grid lg:min-h-[36rem] lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-8 px-5 pb-12 pt-10 md:px-8 lg:py-14 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12">
        <Breadcrumbs items={crumbs} />
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="font-serif text-5xl leading-[1.02] text-balance sm:text-6xl xl:text-7xl">{title}</h1>
        <p className="max-w-lg text-base leading-loose text-muted-foreground">{text}</p>
        {children}
      </div>
      <MediaFrame image={image} label={imageLabel} sizes="(min-width: 1024px) 50vw, 100vw" priority showTag className="min-h-[26rem] rounded-tl-[6rem] lg:min-h-0 lg:rounded-tl-[10rem]" />
    </section>
  )
}
