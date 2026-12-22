import { ProductRoute, productMetadata } from '@/components/products/product-route'

export const metadata = productMetadata('magazine-photo-booth')

export default function Page() {
  return <ProductRoute slug="magazine-photo-booth" />
}
