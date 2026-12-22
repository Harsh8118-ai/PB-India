import type { Product } from '@/types/product'
import { ProductHero, ProductSubnav } from './sections/hero'
import { ProductOverview } from './sections/overview'
import { ProductHowItWorks } from './sections/how-it-works'
import { ProductSpecifications } from './sections/specifications'
import { ProductRentBuy } from './sections/rent-buy'
import { ProductUseCases } from './sections/use-cases'
import { ProductGallery } from './sections/gallery'
import { ProductAvailability, ProductRelated } from './sections/availability-related'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'
import { JsonLd } from '@/components/seo/json-ld'
import { productServiceSchema } from '@/lib/structured-data'

/** Shared template. Every section reads from the product's own data, so pages differ in content, not just name. */
export function ProductPage({ product }: { product: Product }) {
  return (
    <>
      <JsonLd data={productServiceSchema(product)} />
      <ProductHero product={product} />
      <ProductSubnav slug={product.slug} />
      <ProductOverview product={product} />
      <ProductHowItWorks product={product} />
      <ProductSpecifications product={product} />
      <ProductRentBuy product={product} />
      <ProductUseCases product={product} />
      <ProductGallery product={product} />
      <ProductAvailability product={product} />
      <ProductRelated product={product} />
      <div id="faq" className="scroll-mt-36">
        <Faq items={product.faqs} title={`About the ${product.name}`} />
      </div>
      <FinalCta
        title={`Plan your ${product.name} experience.`}
        text="Send an enquiry and we will help you shape the right setup for your occasion."
        product={product}
        location={`product-final:${product.slug}`}
      />
    </>
  )
}
