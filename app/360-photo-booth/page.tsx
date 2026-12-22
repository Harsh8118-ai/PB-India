import { ProductRoute, productMetadata } from '@/components/products/product-route'

export const metadata = productMetadata('360-photo-booth')

export default function Page() {
  return <ProductRoute slug="360-photo-booth" />
}
