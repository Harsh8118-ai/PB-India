import type { Metadata } from 'next'
import { HomePage } from '@/components/home/home-page'
import { buildMetadata } from '@/lib/metadata'

export const metadata: Metadata = {
  ...buildMetadata({
    title: 'Photo Booth Rental, Experiences & Equipment in India',
    description: 'Discover, rent and buy photo booths across India. Compare magazine, vintage, instant, mirror, strip, magnet, 360, AI and DSLR booths for any event.',
    path: '/',
  }),
  title: { absolute: 'Indian Booths | Photo Booth Rental & Equipment in India' },
}

export default function Page() {
  return <HomePage />
}
