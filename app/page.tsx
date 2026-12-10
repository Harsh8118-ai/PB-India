import { Hero } from '@/components/home/hero'
import { BrandIntro } from '@/components/home/brand-intro'
import { CategoryGrid } from '@/components/home/category-grid'
import { RentalSection } from '@/components/home/rental-section'
import { PurchaseSection } from '@/components/home/purchase-section'
import { Gallery } from '@/components/home/gallery'
import { Locations } from '@/components/home/locations'
import { WhyUs } from '@/components/home/why-us'
import { HowItWorks } from '@/components/home/how-it-works'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'

export default function HomePage() {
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
      <HowItWorks />
      <Faq />
      <FinalCta />
    </>
  )
}
