import { ProductRoute, productMetadata } from '@/components/products/product-route'

export const metadata = productMetadata('vintage-photo-booth')

export default function Page() {
  return <ProductRoute slug="vintage-photo-booth" />
}
