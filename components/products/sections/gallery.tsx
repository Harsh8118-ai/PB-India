import type { Product } from '@/types/product'
import { MediaFrame, IllustrationNote } from '@/components/site/media-frame'
import { images } from '@/data/images'

export function ProductGallery({ product }: { product: Product }) {
  const lead = product.image ?? images.galleryWedding
  return (
    <section id="gallery" className="mx-auto max-w-7xl scroll-mt-36 px-5 pb-20 md:px-8 lg:pb-24">
      <h2 className="mb-10 font-serif text-4xl md:text-5xl">Moments guests take home</h2>
      <ul className="grid gap-5 md:grid-cols-12">
        <li className="md:col-span-7 md:row-span-2">
          <MediaFrame image={lead} label={product.name} sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[4/3] rounded-tl-[5rem] md:aspect-auto md:h-full md:min-h-[26rem]" />
        </li>
        <li className="md:col-span-5">
          <MediaFrame image={images.galleryFamily} sizes="(min-width: 768px) 42vw, 100vw" className="aspect-[3/2] rounded-2xl" />
        </li>
        <li className="md:col-span-5">
          <MediaFrame image={images.galleryGarden} sizes="(min-width: 768px) 42vw, 100vw" className="aspect-[3/2] rounded-2xl" />
        </li>
      </ul>
      <IllustrationNote className="mt-6 max-w-2xl" />
    </section>
  )
}
