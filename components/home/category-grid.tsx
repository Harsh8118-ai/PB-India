import { products } from '@/data/products'
import { ProductGrid } from '@/components/products/product-grid'

export function CategoryGrid() {
  return (
    <section id="booths" className="bg-secondary">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
        <div className="mb-16 flex flex-col gap-6">
          <p className="eyebrow">Explore the collection</p>
          <h2 className="max-w-3xl font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
            A booth for every kind of <em className="text-olive">celebration</em>
          </h2>
        </div>
        <ProductGrid products={products} />
      </div>
    </section>
  )
}
