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

## Architecture: one folder per page

Rule of thumb: **`app/` routes are thin; each page has one main Server Component in `components/<page>/`; only genuinely interactive pieces get their own `*-client.tsx` file.**

| Page | Route file | Main component | Client files |
|---|---|---|---|
| Homepage | `app/page.tsx` | `components/home/home.tsx` | none (no interaction to hydrate) |
| 9 product pages | `app/<slug>/page.tsx` | `components/<slug>/<slug>.tsx` (e.g. `components/magazine-photo-booth/magazine-photo-booth.tsx`) | none |
| Blog listing | `app/blog/page.tsx` | `components/blog/blog.tsx` | none |
| 5 articles | `app/blog/<slug>/page.tsx` | `components/blogs/<slug>/<slug>.tsx` | none |
| City pages | `app/[city]/page.tsx` (one route) | `components/city-landing/city-landing.tsx` | none |
| Products, Rent, Purchase, Locations | `app/<route>/page.tsx` | `components/products-landing`, `rent`, `purchase`, `locations` | none |
| Enquiry (`/contact`, `/enquire` redirects here) | `app/contact/page.tsx` | `components/enquire/enquire.tsx` | `enquiry-form-client.tsx` (form state) |
| About | `app/about/page.tsx` | `components/about/about.tsx` | none |

- **Route files** own page metadata and page-level JSON-LD (Service/Article plus BreadcrumbList), using helpers in `lib/metadata.ts` and `lib/structured-data.ts`. Main components never generate metadata or schema.
- **Breadcrumbs** come from one source (`lib/breadcrumbs.ts`): the route feeds it to the JSON-LD and the page feeds the same value to the visible `<Breadcrumbs>`, so the two cannot drift.
- **Shared, not per-page:** `components/site/*` (header, footer, CTA, FAQ, final CTA, hero helpers, enquiry link, media frame), `components/products/product-card.tsx` + `product-grid.tsx`, `components/products/product-parts.tsx`, `components/blogs/blog-card.tsx` + `blog-content.tsx`, `components/seo/json-ld.tsx`.
- **Client Components** use the `-client.tsx` suffix and `"use client"`: `enquiry-form-client`, `mobile-menu-client`, `nav-dropdown-client`, `nav-link-client`, `analytics-events-client` (plus `app/error.tsx`). Do not add one unless the code needs state, event handlers or browser APIs.
- **Product pages are independent on purpose.** Each contains its own copy of the page layout, reading only that product's data, so one booth can be restyled or re-ordered without touching the others. A layout change that should apply to all nine must be made in all nine files.
- **Articles:** the text stays in `data/blog-content/*` (typed blocks) and is rendered by the shared `BlogContent`; each article component owns its hero, sidebar and related-article layout.

## City pages
- `app/[city]/page.tsx` generates `/photo-booth-rental-in-<slug>` for all listed cities (`generateStaticParams`, `generateMetadata`, `dynamicParams = false`; anything else is a 404).
- City content lives in `data/cities.ts` and city-specific `data/*-page.ts` files; the entry component is `components/city-landing/city-landing.tsx`. When adding a city, update `types/city.ts`, `data/cities.ts` and the redirect allowlist in `next.config.mjs` (page, sitemap entry and schema are automatic).
- **Customising one city** (all optional; none are used by default, so every city currently renders the standard page):
  1. `customisation.sectionOrder` in the city's record: reorder or hide standard sections (`intro`, `services`, `booths`, `events`, `local`, `venue`, `quick-enquiry`, `process`, `faq`, `links`). Default order is in `data/city-sections.ts`.
  2. `customisation.extraSections`: add a text/links/image-gallery section after any section (or after the hero).
  3. `components/city-landing/city-extensions.ts`: register a component to replace a city's hero (`Hero`) or to render after a section (`after`). See the example in that file.

## Redirects (all permanent, defined in `next.config.mjs`)
`/booths`, `/booths/<legacy-slug>`, `/enquire`, `/blogs`, `/blogs/:slug` (the article route is now `/blog/<slug>`, one static route per article), `/instant-photo/booth`, `/photo-booth-services-in-<city>` (including the Bangalore alias), `/photo-booth-rental-in-bangalore`, `/<product>/<city>`, and bare `/<city>` (including `/bangalore`).

All legacy city URLs redirect in one hop to `/photo-booth-rental-in-<city>` (HTTP 308). The sitemap, internal links, canonical tags, Open Graph URLs and city Service schema use the new paths. Keep the legacy redirects indefinitely; after deployment, submit the updated `/sitemap.xml` in Google Search Console and monitor indexing of the new URLs. No Change of Address request is needed for a path migration on the same domain.

## Structured data
`Organization` + `WebSite` on every page (one entity each, linked by `@id`, emitted by the root layout); `BreadcrumbList`, `Service` and `Article` are emitted by each route file. No prices, ratings, reviews, addresses or phone numbers are ever emitted.

## Needs review before launch
- Specifications are proposed configurations (each page says so). The only numeric figure is the 360 booth's indicative ~3 m x 3 m clear area. Replace with confirmed details as they are finalised.
- Privacy policy and terms are short plain-language drafts; have them reviewed by a legal professional.
- Add a consent banner before enabling analytics if your audience requires one.
- Enable Next image optimisation on your host (Vercel does; self-hosting needs `sharp`).
- Real photography should replace the AI illustrations; edit `data/images.ts` and set `kind: 'photo'`.
