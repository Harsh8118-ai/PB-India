import { CtaLink } from './cta'

export function FinalCta({
  title = 'Let’s create something worth remembering.',
  text = 'Discover photo booth experiences for your next celebration, event or business — and start a conversation whenever you are ready.',
}: {
  title?: string
  text?: string
}) {
  return (
    <section className="bg-foreground text-background">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 px-5 py-24 text-center md:px-8 md:py-32">
        <p className="eyebrow text-background">Begin the conversation</p>
        <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">{title}</h2>
        <p className="max-w-xl text-sm leading-loose text-background/75">{text}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <CtaLink href="/booths" variant="light">
            Explore booths
          </CtaLink>
          <CtaLink href="/enquire" variant="outline" className="border-background text-background hover:bg-background hover:text-foreground">
            Get in touch
          </CtaLink>
        </div>
      </div>
    </section>
  )
}
