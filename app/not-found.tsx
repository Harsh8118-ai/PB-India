import type { Metadata } from 'next'
import { CtaLink, TextLink } from '@/components/site/cta'

export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: true } }

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-start gap-8 px-5 py-28 md:px-8">
      <p className="eyebrow">Error 404</p>
      <h1 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">We could not find that page</h1>
      <p className="text-base leading-relaxed text-muted-foreground">The link may be out of date or mistyped. Try one of these instead.</p>
      <div className="flex flex-col gap-4 sm:flex-row">
        <CtaLink href="/products">Explore photo booths</CtaLink>
        <CtaLink href="/" variant="outline">Back to home</CtaLink>
      </div>
      <TextLink href="/contact">Contact us</TextLink>
    </section>
  )
}
