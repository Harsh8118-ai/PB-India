import { ProductRoute, productMetadata } from '@/components/products/product-route'

export const metadata = productMetadata('ai-photo-booth')

export default function Page() {
  return <ProductRoute slug="ai-photo-booth" />
}
