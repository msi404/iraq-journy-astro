# SEO implementation — Iraq Journey

## Architecture

Astro is the framework, so the Next.js Metadata API does not apply; the same
responsibilities map onto Astro's own pieces:

| Concern | Where |
| --- | --- |
| Business facts (name, origin, phone, city, Tripadvisor listing, rating, profiles) | `src/data/business.ts` — single source of truth |
| Contact numbers (display / E.164) and WhatsApp links | `src/data/contact.ts` |
| Page metadata (title, description, canonical, hreflang, OG, Twitter, robots, verification) | `src/layouts/Layout.astro`, fed by each page's `meta` in `src/i18n/{en,ar}.ts` |
| Structured data | `src/data/seo.ts` (builders) → `Layout` `schema` prop per page |
| Sitemap | `@astrojs/sitemap` + `sitemapAlias()` in `astro.config.mjs` |
| Robots / llms | `public/robots.txt`, `public/llms.txt` (static, hand-maintained) |
| Verification & analytics IDs | `astro:env` schema in `astro.config.mjs`; `.env.example` |
| Analytics loader / events | `src/components/Analytics.astro`, `src/scripts/track.ts` |
| Validation | `scripts/seo-audit.mjs` (`npm run seo:audit`) |

Decisions:

- **Extend, don't replace.** Canonicals, hreflang, OG and the JSON-LD graph
  already existed and were correct in shape; they were corrected and extended.
- **Content stays in the i18n dictionaries.** Every title and description is
  typed (`Meta` in `types.ts`), so a page cannot ship without one in both
  languages.
- **Tokens for data in copy.** `{rating}` in any string resolves from
  `tripadvisor.rating` (`src/i18n/index.ts`), so the number lives once.
- **No new runtime dependencies.** The audit is plain Node; analytics is
  inline and only when configured.

## Files

Created:

- `src/data/business.ts` — business facts, the Tripadvisor listing, profiles
- `src/components/pages/AboutUsPage.astro`, `src/pages/about-us.astro`, `src/pages/ar/about-us.astro`
- `src/components/Analytics.astro`, `src/scripts/track.ts`
- `scripts/seo-audit.mjs`
- `public/logo.png` (512×512), `public/apple-touch-icon.png` (180×180)
- `.env.example`
- `docs/seo/*.md`

Modified (SEO work):

- `astro.config.mjs` — `env` schema, `build.inlineStylesheets`, `sitemapAlias()`
- `src/layouts/Layout.astro` — brand-once title rule, verification meta, analytics, apple-touch-icon, sitemap link, schema serialisation
- `src/data/seo.ts` — fixed entity IDs; TouristTrip, TouristAttraction, Service, Person builders; safe serialiser
- `src/data/testimonials.ts` — source link now from `business.ts` (Ibrahim's listing)
- `src/i18n/{types,en,ar,index}.ts` — home hero/meta, brief's page titles, rating attribution, `aboutUs`, footer column + Tripadvisor label, destination related links, `{rating}` token
- `src/components/pages/HomePage.astro` — H1/tagline/intro, attributed rating, hero image sizes, tracking attributes
- `ReviewsPage`, `ContactPage`, `GuidePage`, `TripsPage`, `HeritagePage`, `DestinationDetailPage`, `DestinationsPage` — schema, Tripadvisor split, related links, tracking attributes
- `src/components/Footer.astro` — company column, `<address>`, business Tripadvisor link
- `src/components/Button.astro` — passes `data-*` attributes through
- `src/components/TripCard.astro` — image `sizes`/quality, tracking attributes
- `src/pages/404.astro` — single H1
- `public/robots.txt` (sitemap line), `public/llms.txt` (about page, Tripadvisor listing)
- `package.json` — `check` and `seo:audit` scripts

Removed: `src/scripts/carousel.ts` (orphaned by the redesign).

## Metadata

- `<title>`: `seoTitle` + " | Iraq Journey" (Arabic: " | رحلة العراق"), **unless
  the headline already names the brand**, in which case it is used as written
  (home, contact, about-us). The audit fails any title with the brand twice.
- Brief's titles applied: home, Baghdad, Babylon, Marshes, Book, Contact,
  About-us (Arabic equivalents written for each).
- Description, canonical, `og:*` (type, url, title, description, image 1200×630
  + alt, site_name, locale + alternate), `twitter:*` on every page.
- `robots`: `index, follow, max-image-preview:large…` on public pages;
  `noindex, follow` only on the 404 page.

## Structured data

One `@graph` per page:

- `TravelAgency` `https://www.iraq-journey.site/#organization` — identical on
  every page: name, Arabic alternate name, root URL,
  description, PNG logo, image, telephone, contactPoint (WhatsApp, English and
  Arabic), areaServed Iraq, address (Baghdad, IQ — city only, as stated on the
  site), `sameAs` = the Tripadvisor listing (Ibrahim Tour Guide, d34112605).
- `WebSite` `https://www.iraq-journey.site/#website` — publisher → organisation,
  `inLanguage` en + ar-IQ.
- Page node (`WebPage`, `AboutPage`, `ContactPage`, `CollectionPage`,
  `FAQPage`, `ProfilePage`) — `isPartOf` → website, `publisher` → organisation,
  `primaryImageOfPage` ImageObject, breadcrumb.
- Page-specific: `BreadcrumbList`; `TouristDestination` (destination pages);
  `TouristTrip` ×6 with itineraries and `provider` (trips); `TouristAttraction`
  list (heritage); `Service` (about-us, trips); `Person` Ibrahim
  `/#ibrahim` with `worksFor` → organisation and `sameAs` → his own listing
  (guide, about-us); FAQ `Question`s (plan pages, book).
- Deliberately absent: `AggregateRating`/`Review` (self-serving, and the
  reviews belong to Ibrahim's listing), `Offer`/prices, opening hours,
  coordinates, founding date, street address, social profiles. Article /
  BlogPosting: not applicable (no blog).
- Serialised with `<`, U+2028 and U+2029 escaped (`serializeJsonLd`).

## Sitemap

`@astrojs/sitemap` writes `sitemap-index.xml` + `sitemap-0.xml` with
`xhtml:link` hreflang pairs for every page; the 404 page is filtered out.
`sitemapAlias()` copies the index to `sitemap.xml` after the build, so both
URLs serve the same file with no redirect. 56 URLs (28 English, 28 Arabic).
`lastmod` is omitted: there is no reliable per-page modification date, and a
build timestamp would be an invented one.

## Canonicals and URLs

Production origin `https://www.iraq-journey.site` (`astro.config.mjs` `site`,
equal to `business.origin`, checked by the audit). Trailing slashes never
appear in links, canonicals or the sitemap; Vercel 308-redirects slashed
variants (verified live). HTTP→HTTPS and apex→www are enforced by Vercel
(verified live). Query strings are not part of any canonical. No URL changed.

## International SEO

`<html lang dir>` = `en ltr` / `ar rtl`. Each page: self-canonical,
`hreflang="en"`, `hreflang="ar"`, `hreflang="x-default"` (English), all
reciprocal (audited). Arabic is never canonicalised to English. `og:locale`
`en_US` / `ar_IQ` with the other as alternate. Arabic titles, descriptions and
OG text are written in Arabic.

## Analytics (off by default)

`PUBLIC_GA4_MEASUREMENT_ID` or `PUBLIC_GTM_CONTAINER_ID` turns it on (GTM wins
if both are set, so GA4 never loads twice). Consent mode defaults deny every
storage type, analytics included, until a consent banner grants it.
Events (`src/scripts/track.ts`): `whatsapp_click`, `phone_click`,
`email_click`, `tripadvisor_click` (`listing`: guide/other),
`tour_inquiry` (`trip_id`), `select_destination` (`destination`),
`destination_select` (booking form), `booking_form_submit`,
`contact_form_submit`. No href, form value or message text is ever sent: a
`wa.me` link carries the visitor's name and notes in its query string.

## Test results (this session)

| Check | Result |
| --- | --- |
| `npm run check` (astro check / TypeScript) | 0 errors, 0 warnings, 0 hints (93 files) |
| `npm run build` | Complete |
| `npm run seo:audit` | 0 errors, 0 warnings (57 pages, 56 indexable, 56 sitemap URLs) |
| `npm run seo:audit -- --base http://localhost:4400` (preview) | 0 errors: unknown route → 404; all 56 sitemap URLs, `/sitemap.xml`, `/robots.txt` → 200 |
| Audit self-test (13 deliberate faults injected into a built page) | All 13 detected, then file restored |
| Analytics off by default | No `googletagmanager` reference and no tracker in the default build |
| Analytics on (`G-TEST1234`, scratch build) | gtag tag, Bing meta and tracker present |
| Lint | Not configured in this project |
| Unit/E2E tests | None exist in this project |

### Lab performance (Lighthouse 12.8.2, mobile emulation, local `astro preview`)

Lab data only, on a local server; not field (CrUX) data. "Before" = the
redesign build before SEO changes (single run); "after" = median of 3 runs.

| Page | Perf before → after | LCP before → after | FCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- |
| `/` | 87 → 92 | 3.91 s → 3.31 s | 1.67 → 1.66 s | 0.002 → 0.000 | 0 ms |
| `/ar` | 80 → 85 | 4.58 s → 3.84 s | 2.56 → 2.56 s | 0 → 0.023 | 0 ms |
| `/destinations/baghdad` | 92 → 93 | 3.31 s → 3.08 s | 1.66 → 1.66 s | 0 | 0 ms |

Accessibility, Best Practices and SEO scored 100 on all three, before and
after.

Caveat on `/`: the LCP *element* changed. Before, it was the hero image; after,
it is the new brand-introduction paragraph, which pushes the image further down
the 412 px emulated viewport. So the English home LCP gain is partly a
different element being measured, not only a faster image. `/ar` (hero image
both before and after) and `/destinations/baghdad` are like-for-like
comparisons. Remaining lab LCP is the throttled download of the hero photograph
(~106 KB WebP); real-user LCP will differ and should be read from Search
Console's Core Web Vitals report once enough traffic exists.
