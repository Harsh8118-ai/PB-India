import { ProductRoute, productMetadata } from '@/components/products/product-route'

export const metadata = productMetadata('dslr-photo-booth')

export default function Page() {
  return <ProductRoute slug="dslr-photo-booth" />
}
