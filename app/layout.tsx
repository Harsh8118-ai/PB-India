import type { Metadata, Viewport } from 'next'
import { DM_Sans, Italiana } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/site/header'
import { Footer } from '@/components/site/footer'
import { FloatingEnquiry } from '@/components/site/floating-enquiry'
import { Analytics } from '@/components/site/analytics'
import { JsonLd } from '@/components/seo/json-ld'
import { organizationSchema, websiteSchema } from '@/lib/structured-data'
import { siteConfig } from '@/lib/site-config'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--site-sans', display: 'swap' })
const italiana = Italiana({ subsets: ['latin'], weight: '400', variable: '--site-serif', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Photo Booth Rental & Equipment in India`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: siteConfig.url,
    images: [{ url: siteConfig.assets.ogImage, width: 1200, height: 630, alt: `${siteConfig.name}: photo booth rentals and equipment in India` }],
  },
  twitter: { card: 'summary_large_image' },
  ...(siteConfig.googleSiteVerification ? { verification: { google: siteConfig.googleSiteVerification } } : {}),
}

export const viewport: Viewport = {
  themeColor: '#f7f6f1',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={siteConfig.language} className={`${dmSans.variable} ${italiana.variable}`}>
      <body className="min-h-screen font-sans">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Analytics />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-foreground focus:px-4 focus:py-3 focus:text-sm focus:text-background"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingEnquiry />
      </body>
    </html>
  )
}
