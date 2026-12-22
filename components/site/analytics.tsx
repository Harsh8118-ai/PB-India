import Script from 'next/script'
import { siteConfig } from '@/lib/site-config'
import { AnalyticsEvents } from './analytics-events.client'

/**
 * Loads analytics only when an ID is configured (NEXT_PUBLIC_GTM_ID or
 * NEXT_PUBLIC_GA4_ID). With neither set this renders nothing and ships no
 * tracking JavaScript. GTM takes priority if both are set, to avoid double counting.
 *
 * Add a consent banner before enabling in regions that require one.
 */
export function Analytics() {
  const { gtmId, ga4Id } = siteConfig.analytics
  if (!gtmId && !ga4Id) return null

  return (
    <>
      {gtmId ? (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      ) : (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${ga4Id}');`}
          </Script>
        </>
      )}
      <AnalyticsEvents />
    </>
  )
}
