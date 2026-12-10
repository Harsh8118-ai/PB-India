const reasons = [
  { title: 'Multiple booth experiences', text: 'Six distinct categories to explore, each with its own character.' },
  { title: 'Rental and purchase options', text: 'Rent for a single occasion or explore equipment to own.' },
  { title: 'Event-focused solutions', text: 'Booth experiences shaped around weddings, parties and brands.' },
  { title: 'Locations across India', text: 'Discover experiences in major cities and beyond.' },
  { title: 'Easy enquiry experience', text: 'Short forms and WhatsApp for quick conversations.' },
  { title: 'For individuals and businesses', text: 'Journeys for couples, planners, venues and entrepreneurs.' },
]

export function WhyUs() {
  return (
    <section className="bg-secondary/60">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-28">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <p className="eyebrow">The standard</p>
          <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-6xl">
            Considered, from first look to <em className="text-olive">final frame.</em>
          </h2>
        </div>
        <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7">
          {reasons.map(({ title, text }) => (
            <li key={title} className="flex flex-col gap-3 border-t border-foreground/15 pt-6">
              <h3 className="font-serif text-2xl md:text-3xl">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
