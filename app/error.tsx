'use client'

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-start gap-8 px-5 py-28 md:px-8">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">We hit a problem loading this page</h1>
      <p className="text-base leading-relaxed text-muted-foreground">Please try again. If it keeps happening, contact us and we will help.</p>
      <button type="button" onClick={reset} className="inline-flex min-h-12 items-center bg-foreground px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-background transition-colors hover:bg-olive-deep">
        Try again
      </button>
    </section>
  )
}
