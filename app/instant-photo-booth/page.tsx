import { ProductRoute, productMetadata } from '@/components/products/product-route'

export const metadata = productMetadata('instant-photo-booth')

export default function Page() {
  return <ProductRoute slug="instant-photo-booth" />
}
