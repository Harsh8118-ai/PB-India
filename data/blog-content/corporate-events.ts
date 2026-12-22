import type { BlogBlock } from '@/types/blog'
import { a, callout, h2, h3, p, ul } from './_helpers'

export const corporateEventsContent: BlogBlock[] = [
  p('At a corporate event a photo booth earns its place only if it does a job: starting conversations, carrying a brand, rewarding attendees or generating content. Picking one because it looks fun is a common mistake. This guide walks through how to decide what the booth is for, how to match a format to that purpose, and the practical planning that keeps it running smoothly.'),

  h2('define-the-goal', 'Start with the objective'),
  p('Write down one primary goal for the booth. The format that serves it will usually be obvious.'),
  ul(
    ['Brand engagement: you want people to associate your brand with a positive moment and share it.'],
    ['Networking: you want attendees to mingle; groups-friendly formats work better than solo ones.'],
    ['Keepsake or reward: you want attendees to leave with something physical.'],
    ['Content: you want shareable media for social channels.'],
    ['Lead capture: you want contact details, with proper consent.'],
  ),

  h2('match-format-to-goal', 'Match the format to the goal'),
  ul(
    [a('360 photo booth', '/360-photo-booth'), ': strong for shareable video and high energy at launches and parties.'],
    [a('AI photo booth', '/ai-photo-booth'), ': strong for novelty and conversation at technology and brand events.'],
    [a('DSLR photo booth', '/dslr-photo-booth'), ': strong where portrait quality matters, such as award nights and leadership events.'],
    [a('Magazine photo booth', '/magazine-photo-booth'), ': strong for brand storytelling through a custom cover design.'],
    [a('Instant photo booth', '/instant-photo-booth'), ': strong for tangible keepsakes at conferences and trade shows.'],
    [a('Magnet photo booth', '/magnet-photo-booth'), ': strong as a lasting giveaway at stalls and stands.'],
  ),

  h2('think-about-throughput', 'Think about throughput'),
  p('The most common problem at corporate events is a queue that grows faster than it shrinks. Before choosing, estimate how many people will want to take part and how long each session takes.'),
  callout('An illustrative example', 'If a session takes about two minutes including the walk-up and walk-away, one booth completes roughly thirty sessions an hour. At an event of three hundred guests with a three-hour window, that is ninety sessions, so most people will not take part. These numbers are only an example; real session times depend on the format, guests and operator.'),
  p('If throughput is a concern, choose a format with quick sessions, add a second station, or encourage group use. Formats that involve printing or finishing, such as magnets, are slower per guest.'),

  h2('branding-and-customisation', 'Branding and customisation'),
  p('Share logo files, brand colours and any approved messaging early. Templates and overlays are usually proofed before the event, so allow time for revisions. Keep branding clear but not overwhelming: guests share what they like looking at.'),

  h2('delivery-and-connectivity', 'Photo delivery and connectivity'),
  p('Digital delivery by QR code or link is standard, but it depends on connectivity at the venue. Check Wi-Fi or mobile coverage and ask the booth team whether the booth works offline and shares later. Some formats, such as the AI booth, may also rely on a network connection for processing.'),

  h2('data-and-consent', 'Data and consent'),
  p('If you collect contact details, or if guests’ images are processed by software, tell attendees plainly what happens to their data and obtain consent where required. Agree storage and deletion arrangements with the provider before the event. Your own legal or compliance team should review these arrangements.'),

  h2('logistics', 'Practical planning checklist'),
  ul(
    ['Confirm the booth location, power and floor space with the venue.'],
    ['Agree setup and breakdown windows in writing.'],
    ['Plan where queues will form so they do not block entrances or catering.'],
    ['Brief your event team and the booth attendant on the plan for the day.'],
    ['Decide who owns the event content and how it will be used afterwards.'],
  ),

  h2('measuring-success', 'Measuring success'),
  p('Decide in advance how you will judge the booth. Useful measures include the number of sessions, the number of shares if your delivery method records them, and feedback from attendees. Compare them with the goal you set at the start.'),
  p('Ready to plan? Start an enquiry through our ', a('contact page', '/contact'), ' with your event type, date, city and goal.'),

  h2('faqs', 'Frequently asked questions'),
  h3('How far in advance should we book for a corporate event?'),
  p('As early as your date and venue are fixed, particularly if you need custom branding. Design proofs and approvals take time.'),
  h3('Can the booth be branded with our logo?'),
  p('Yes. Overlays, templates and, for some formats, backdrops and finishes can carry your logo and brand colours.'),
  h3('Which booth is best for a large conference?'),
  p('Look for quick sessions and clear branding. The DSLR, instant and AI booths are common choices; for very large events consider a second station.'),
]
