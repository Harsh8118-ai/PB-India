import { MediaFrame, IllustrationNote } from '@/components/site/media-frame'
import { images } from '@/data/images'

export function Gallery({ title = 'Made for the moments between the moments', eyebrow = 'Moments we design for' }: { title?: string; eyebrow?: string }) {
  return (
    <section className="bg-secondary/60">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
        <div className="mb-14 flex flex-col gap-6">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="max-w-3xl font-serif text-5xl leading-[1.05] text-balance md:text-7xl">{title}</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-[1.75fr_1fr_1.25fr] md:grid-rows-[16rem_16rem_auto]">
          <MediaFrame image={images.galleryWedding} sizes="(min-width: 768px) 45vw, 100vw" className="group aspect-[4/3] rounded-bl-[5rem] md:row-span-2 md:aspect-auto" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
          <MediaFrame image={images.galleryGarden} sizes="(min-width: 768px) 25vw, 100vw" className="group aspect-[3/4] md:row-span-2 md:aspect-auto" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
          <MediaFrame image={images.galleryCorporate} sizes="(min-width: 768px) 30vw, 100vw" className="group aspect-[3/2] md:aspect-auto" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
          <MediaFrame image={images.galleryFamily} sizes="(min-width: 768px) 30vw, 100vw" className="group aspect-[3/2] md:aspect-auto" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
          <blockquote className="flex flex-col gap-4 bg-olive-deep px-8 py-10 text-background md:px-10">
            <p className="font-serif text-3xl leading-snug text-pretty">“The best photographs happen when nobody is trying too hard.”</p>
            <footer className="text-[11px] uppercase tracking-[0.22em]">The Indian Booths way</footer>
          </blockquote>
        </div>
        <IllustrationNote className="mt-8 max-w-2xl" />
      </div>
    </section>
  )
}
