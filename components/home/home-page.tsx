import { Hero } from './hero'
import { BrandIntro } from './brand-intro'
import { CategoryGrid } from './category-grid'
import { RentalSection } from './rental-section'
import { PurchaseSection } from './purchase-section'
import { Gallery } from './gallery'
import { Locations } from './locations'
import { WhyUs } from './why-us'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'
import { homeFaqs } from '@/data/faqs'

export function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <CategoryGrid />
      <RentalSection />
      <PurchaseSection />
      <Gallery />
      <Locations />
      <WhyUs />
      <Faq items={homeFaqs} title="Questions, answered" />
      <FinalCta />
    </>
  )
}
