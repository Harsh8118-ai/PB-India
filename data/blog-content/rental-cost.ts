import type { BlogBlock } from '@/types/blog'
import { a, callout, h2, h3, p, ul } from './_helpers'

export const rentalCostContent: BlogBlock[] = [
  p('“How much does it cost?” is usually the first question people ask about photo booth rental, and the honest answer is that it depends. Two quotes for the same evening can differ widely because they may not be quoting the same thing. This guide explains what drives photo booth rental pricing in India, how to compare quotes fairly, and what to ask before you book.'),
  callout('A note on prices', 'This article deliberately does not list rupee figures. Prices vary by format, city, date and what is included, and a number published here could mislead. Indian Booths quotes each rental individually after you share your event details; you can start on our ', a('contact page', '/contact'), '.'),

  h2('what-drives-the-price', 'What drives photo booth rental pricing'),
  h3('The booth format'),
  p('Formats differ in equipment, transport and operation. A compact print-focused setup such as the ', a('instant photo booth', '/instant-photo-booth'), ' is a different proposition from a ', a('360 photo booth', '/360-photo-booth'), ' with a motorised platform, or a ', a('vintage photo booth', '/vintage-photo-booth'), ' cabin that has to be moved and assembled.'),
  h3('Event duration'),
  p('Most rentals are priced for a block of hours. Longer blocks cost more, though not always proportionally, because setup and travel are fixed costs. Ask whether setup time counts inside your booked hours.'),
  h3('Customisation'),
  p('A standard template is simpler than a bespoke design. Custom cover designs, backdrops, animations and branded finishes add design time and sometimes materials.'),
  h3('Prints and other deliverables'),
  p('If prints are included, the printer, media and your guest count matter. Digital-only delivery generally costs less to provide than printing for every guest. Ask what is included per guest and what happens if you run out.'),
  h3('Setup and operational requirements'),
  p('Larger booths need more setup time, space and sometimes more staff. Venues with difficult access, such as upper floors without lifts or distant loading areas, add effort.'),
  h3('Location and logistics'),
  p('Distance, travel time, and any overnight stay add to the cost of events outside the base city. Event dates matter too: peak wedding dates are in higher demand. Browse our ', a('locations', '/locations'), ' and share your venue and date for an accurate view.'),

  h2('comparing-quotes', 'How to compare quotes fairly'),
  p('Putting quotes side by side only works if each one covers the same things. Ask every provider the same questions and write down the answers.'),
  ul(
    ['How many hours are included, and does setup time count within them?'],
    ['Is an attendant included for the whole period?'],
    ['Are prints included? If so, how many, in what size, and what is the cost beyond that?'],
    ['What customisation is included, and what is charged extra?'],
    ['What are the space, power and connectivity requirements?'],
    ['Are delivery, installation and removal included, or charged separately?'],
    ['What happens if something fails on the day, and is there backup equipment?'],
  ),

  h2('questions-before-booking', 'Questions to ask before you book'),
  ul(
    ['Can you share examples of the booth in a setting like mine?'],
    ['What do you need from me, and by when, for design proofs?'],
    ['What are the cancellation and rescheduling terms?'],
    ['What deposit is required and when is the balance due?'],
    ['Who will be at the event and how can I reach them on the day?'],
  ),
  p('Always get the answers in writing. A clear written quote protects both you and the provider.'),

  h2('budgeting-tips', 'Budgeting tips'),
  ul(
    ['Decide what the booth is for first. A keepsake-led event needs prints; a social-led event may only need digital delivery.'],
    ['Spend where guests will notice: placement, lighting and a clear template matter more than extras.'],
    ['Book early for peak dates; flexibility on the date can sometimes widen your options.'],
    ['Consider one well-chosen booth rather than several that compete for attention.'],
  ),

  h2('rent-versus-buy', 'Rent or buy?'),
  p('If you expect to use booths at several events, or want to build a business, buying can make sense. Our ', a('purchase page', '/purchase'), ' explains how to explore it, and our guide to ', a('starting a photo booth business in India', '/blog/how-to-start-a-photo-booth-business-in-india'), ' covers what to think about.'),

  h2('faqs', 'Frequently asked questions'),
  h3('Why don’t you publish a price list?'),
  p('Because the same format can be configured very differently depending on duration, customisation and location. A list would be either misleading or so broad as to be useless. A short enquiry lets us give you a number that actually applies to your event.'),
  h3('Is a deposit usually required?'),
  p('Deposits are common in the events industry. The specific terms for an Indian Booths rental are shared in your quote.'),
  h3('Can I get a quote for more than one booth?'),
  p('Yes. Mention each booth and function when you enquire, and the quote can cover all of them.'),
]
