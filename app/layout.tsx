
import type React from "react"
import type { Metadata, Viewport } from "next"
import { Space_Grotesk, Inter, Comic_Neue, Cormorant_Garamond, DM_Sans, Italiana, Manrope } from "next/font/google"
import "./globals.css"

import { Analytics } from "@/components/analytics"
import { Suspense } from "react"
import Script from "next/script"
import { SiteHeader } from '@/components/site/header'
import { SiteFooter } from '@/components/site/footer'
import { WhatsAppButton } from '@/components/site/whatsapp-button'

// ============================================================
// 1. WEBSITE CONFIGURATION
// ============================================================

const SITE_CONFIG = {
  name: "Photo Booth India",
  shortName: "Indian Booths",
  url: "https://photoboothindia.com",

  email: "indianbooths@gmail.com",
  phone: "",

  instagram: "https://www.instagram.com/indianbooths/",

  // Add these URLs when your social accounts are created.
  facebook: "",
  linkedin: "",
  youtube: "",

  // Google Search Console verification code.
  googleVerification: "",

  // Google Tag Manager ID.
  // Example: GTM-XXXXXXXX
  gtmId: "",

  // Microsoft Clarity Project ID.
  clarityId: "",

  // Business coverage.
  country: "India",
  primaryLocation: "Delhi NCR",
  businessType: "Service Area Business",
}

// ============================================================
// 2. PUBLIC ASSETS
// ============================================================

// IMPORTANT:
// Create these files inside your Next.js /public folder:
//
// /public/logo.webp
// /public/og-image.webp
// /public/favicon.ico
//
// /logo.webp       = Main website logo
// /og-image.webp   = Open Graph / social sharing image (1200x630)
// /favicon.ico     = Browser favicon
//
// Update the paths below if you choose different filenames.

const ASSETS = {
  logo: "/logo.webp",
  ogImage: "/og-image.webp",
  favicon: "/favicon.ico",
}

// ============================================================
// 3. FONT CONFIGURATION
// ============================================================

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
})

const comicNeue = Comic_Neue({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-comic-neue",
})

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
})

const italiana = Italiana({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-italiana',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

// ============================================================
// 4. SOCIAL MEDIA CONFIGURATION
// ============================================================

const SOCIAL_LINKS = [
  SITE_CONFIG.instagram,
  SITE_CONFIG.facebook,
  SITE_CONFIG.linkedin,
  SITE_CONFIG.youtube,
].filter(Boolean)

// ============================================================
// 5. SEO METADATA
// ============================================================

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),

  title: {
    default:
      "Photo Booth India | Photo Booth Rentals & Sales Across India",
    template: "%s | Photo Booth India",
  },

  description:
    "Explore premium photo booth rentals, interactive photo experiences and photo booths for sale across India. Discover 360, Magazine, Vintage, Mirror, AI and DSLR photo booths for weddings, corporate events and celebrations.",

  keywords: [
    "photo booth India",
    "photo booth rental India",
    "photo booth for rent",
    "photo booth for sale",
    "360 photo booth rental",
    "magazine photo booth",
    "vintage photo booth",
    "mirror photo booth",
    "AI photo booth",
    "DSLR photo booth",
    "wedding photo booth",
    "corporate photo booth",
    "photo booth Delhi NCR",
    "photo booth manufacturers India",
    "photo booth suppliers India",
    "event photo booth rental",
    "interactive event experiences",
  ],

  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:
      "Photo Booth India | Rentals, Sales & Interactive Photo Experiences",

    description:
      "Discover photo booth rentals, sales and interactive event experiences across India. Explore 360, Magazine, Vintage, Mirror, AI and DSLR photo booths.",

    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,

    images: [
      {
        url: ASSETS.ogImage,
        width: 1200,
        height: 630,
        alt: "Photo Booth India - Photo Booth Rentals and Experiences",
      },
    ],

    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Photo Booth India | Photo Booth Rentals & Sales",

    description:
      "Explore photo booth rentals, interactive experiences and photo booths for sale across India.",

    images: [ASSETS.ogImage],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: ASSETS.favicon,
    apple: ASSETS.logo,
  },

  // Add your Google Search Console verification code later.
  ...(SITE_CONFIG.googleVerification
    ? {
      verification: {
        google: SITE_CONFIG.googleVerification,
      },
    }
    : {}),
}

// ============================================================
// 6. STRUCTURED DATA (JSON-LD)
// ============================================================

// Organization Schema
// No public street address or unverified ratings are included.
// Add verified business information when available.

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",

  "@id": `${SITE_CONFIG.url}/#organization`,

  name: SITE_CONFIG.name,
  alternateName: SITE_CONFIG.shortName,

  url: SITE_CONFIG.url,
  logo: `${SITE_CONFIG.url}${ASSETS.logo}`,

  description:
    "Photo Booth India provides photo booth rentals, interactive photo experiences and photo booth sales for weddings, corporate events, brand activations and celebrations across India.",

  email: SITE_CONFIG.email,

  areaServed: {
    "@type": "Country",
    name: SITE_CONFIG.country,
  },

  sameAs: SOCIAL_LINKS,
}

// Website Schema
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",

  "@id": `${SITE_CONFIG.url}/#website`,

  name: SITE_CONFIG.name,
  alternateName: SITE_CONFIG.shortName,

  url: SITE_CONFIG.url,

  publisher: {
    "@id": `${SITE_CONFIG.url}/#organization`,
  },

  inLanguage: "en-IN",
}

// ============================================================
// 7. THIRD-PARTY SCRIPTS & TRACKING
// ============================================================

// All third-party integrations are managed here.
//
// Add your IDs in SITE_CONFIG above.
// Scripts will automatically load when an ID is provided.
//
// Currently supported:
// 1. Google Tag Manager
// 2. Microsoft Clarity
//
// Future integrations can also be added here.

function ThirdPartyScripts() {
  return (
    <>
      {/* Google Tag Manager */}

      {SITE_CONFIG.gtmId && (
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
        >
          {`
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({
                'gtm.start': new Date().getTime(),
                event:'gtm.js'
              });

              var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),
              dl=l!='dataLayer'?'&l='+l:'';

              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;

              f.parentNode.insertBefore(j,f);

            })(window,document,'script','dataLayer','${SITE_CONFIG.gtmId}');
          `}
        </Script>
      )}

      {/* Microsoft Clarity */}

      {SITE_CONFIG.clarityId && (
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
        >
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){
                (c[a].q=c[a].q||[]).push(arguments)
              };

              t=l.createElement(r);
              t.async=1;
              t.src="https://www.clarity.ms/tag/"+i;

              y=l.getElementsByTagName(r)[0];
              y.parentNode.insertBefore(t,y);

            })(window,document,"clarity","script","${SITE_CONFIG.clarityId}");
          `}
        </Script>
      )}
    </>
  )
}

// ============================================================
// 8. ROOT LAYOUT
// ============================================================

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f6f0',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en-IN"
      className={`${spaceGrotesk.variable} ${comicNeue.variable} ${inter.variable} ${cormorant.variable} ${manrope.variable} ${italiana.variable} ${dmSans.variable} bg-background antialiased`}>
      <head>

        {/* Website structured data */}

        <Script
          id="organization-schema"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <Script
          id="website-schema"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />

        {/* Third-party integrations */}

        <ThirdPartyScripts />

      </head>

      <body className="antialiased">

        {/* Google Tag Manager noscript */}

        {SITE_CONFIG.gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${SITE_CONFIG.gtmId}`}
              height="0"
              width="0"
              style={{
                display: "none",
                visibility: "hidden",
              }}
            />
          </noscript>
        )}

          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <WhatsAppButton />
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
