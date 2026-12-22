import { ProductRoute, productMetadata } from '@/components/products/product-route'

export const metadata = productMetadata('magnet-photo-booth')

export default function Page() {
  return <ProductRoute slug="magnet-photo-booth" />
}
