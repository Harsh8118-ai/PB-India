# Indian Booths: handoff notes

## Run it
```bash
pnpm install            # packageManager is pnpm; package-lock.json is kept in sync for npm users
cp .env.example .env.local   # then fill in values
pnpm dev
pnpm typecheck && pnpm lint && pnpm build
```
`ignoreBuildErrors` has been removed: TypeScript errors now fail the build.

## Replace these placeholders (nothing breaks while they are empty)
| What | Where | Behaviour until set |
|---|---|---|
| WhatsApp / phone number | `NEXT_PUBLIC_WHATSAPP_NUMBER` (digits with country code, e.g. `919876543210`; `+` and spaces are stripped) | Every enquiry CTA falls back to the prefilled `/contact` form. No `wa.me` or `tel:` link is ever rendered. |
| Email | `NEXT_PUBLIC_CONTACT_EMAIL` | Hidden; omitted from schema |
| LinkedIn URL | `NEXT_PUBLIC_LINKEDIN_URL` | Hidden; omitted from `sameAs` (Instagram and Threads are built from @indianbooths) |
| GTM / GA4 | `NEXT_PUBLIC_GTM_ID` or `NEXT_PUBLIC_GA4_ID` | No analytics script loads at all |
| Search Console token | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Tag omitted |
| Logo, favicon, share image | `components/site/logo.tsx`, `app/icon.svg`, `app/apple-icon.png`, `public/icon-192.png`, `public/icon-512.png`, `public/og-image.png`, `public/images/brand/` | Placeholders |
| Images | `data/images.ts` (single registry, with real pixel dimensions) | AI illustrations, labelled as such in the UI |

All contact and social config lives in `lib/site-config.ts`.

## WhatsApp enquiry flow
- `lib/whatsapp.ts` builds every message (`buildEnquiryMessage`). Examples: "Hello Indian Booths, I'd like to enquire about Mirror Photo Booth purchase in Mumbai. Could you share the configuration options and a quote?"
- `components/site/enquiry-link.tsx` (`EnquiryLink`) is the only component used for enquiry CTAs. With a number configured it renders a `wa.me` link (new tab, `noopener noreferrer`); otherwise it links to `/contact?type=…&booth=…&city=…`.
- The `/contact` form uses the same builder, then adds the visitor's details. It stores nothing.
- Analytics events: `whatsapp_click` (direct), `rental_cta_click` / `purchase_cta_click` / `enquiry_cta_click` (form fallback). Navigation buttons that go to `/rent` or `/purchase` use `explore_rent_click` / `explore_purchase_click`.

## City pages
- One route: `app/[city]/page.tsx` generates `/photo-booth-services-in-<slug>` for all 15 cities via `generateStaticParams`; `dynamicParams = false` makes any other value a 404.
- All city content lives in `data/cities.ts` (intro, weddings, corporate, local context, venue and setup, booking note, a note for each of the nine booths, FAQs, nearby cities, event areas). The page template is `components/cities/city-page.tsx`.
- Slug for Bengaluru is `bengaluru`. Add a city by extending `types/city.ts` and `data/cities.ts`; its page, sitemap entry and schema are generated automatically.
- The earlier product x city pages (`/<product>/<city>`) were removed as duplication and redirect to the city page.

## Redirects (all permanent, defined in `next.config.mjs`)
`/booths`, `/booths/<legacy-slug>`, `/enquire`, `/blogs`, `/blogs/:slug`, `/instant-photo/booth`, `/photo-booth-services-in-bangalore`, `/<product>/<city>`, and bare `/<city>` (including `/bangalore`).

## Structured data
`Organization` + `WebSite` on every page (one entity each, linked by `@id`); `BreadcrumbList` matching the visible trail; `Service` on the nine product pages and fifteen city pages; `Article` on blog posts. No prices, ratings, reviews, addresses or phone numbers are ever emitted.

## Needs review before launch
- Specifications are proposed configurations (each page says so). The only numeric figure is the 360 booth's indicative ~3 m x 3 m clear area. Replace with confirmed details as they are finalised.
- Privacy policy and terms are short plain-language drafts; have them reviewed by a legal professional.
- Add a consent banner before enabling analytics if your audience requires one.
- Enable Next image optimisation on your host (Vercel does; self-hosting needs `sharp`).
- Real photography should replace the AI illustrations; edit `data/images.ts` and set `kind: 'photo'`.
