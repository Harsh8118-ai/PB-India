import type { Metadata } from 'next'
import { CategoryGrid } from '@/components/home/category-grid'
import { PageIntro } from '@/components/site/page-intro'
import { FinalCta } from '@/components/site/final-cta'

export const metadata: Metadata = {
  title: 'Explore Photo Booths',
  description: 'Explore 360, magazine, mirror selfie, vintage, AI and DSLR photo booths for rental and purchase across India.',
}

export default function BoothsPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: '/', name: 'Home' }, { name: 'Explore Booths' }]}
        eyebrow="The Collection"
        title="Explore photo booths"
        text="Six photo booth categories, each with its own personality. Look for the Rental and Purchase labels to see how each booth is available."
      />
      <CategoryGrid showHeading={false} />
      <FinalCta />
    </>
  )
}
