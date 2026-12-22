import { ProductRoute, productMetadata } from '@/components/products/product-route'

export const metadata = productMetadata('strip-photo-booth')

export default function Page() {
  return <ProductRoute slug="strip-photo-booth" />
}
