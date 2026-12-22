import { TextLink } from '@/components/site/cta'

export function BrandIntro() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-8 lg:grid-cols-12 lg:gap-8 lg:py-28">
      <div className="lg:col-span-3">
        <p className="eyebrow">More than a photograph</p>
      </div>
      <h2 className="font-serif text-4xl leading-[1.12] text-pretty md:text-6xl lg:col-span-6">
        We bring together India’s most exciting photo booth experiences, so you can find the one that feels <em className="text-olive">just right.</em>
      </h2>
      <div className="flex flex-col gap-8 lg:col-span-3 lg:justify-end lg:pl-6">
        <p className="text-xs leading-loose text-muted-foreground">
          From intimate wedding celebrations to large-scale brand activations, compare memorable formats with considered design and clear specifications.
        </p>
        <TextLink href="/about">Meet Indian Booths</TextLink>
      </div>
    </section>
  )
}
