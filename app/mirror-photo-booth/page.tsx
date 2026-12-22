import { ProductRoute, productMetadata } from '@/components/products/product-route'

export const metadata = productMetadata('mirror-photo-booth')

export default function Page() {
  return <ProductRoute slug="mirror-photo-booth" />
}
