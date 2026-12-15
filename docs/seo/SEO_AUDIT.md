# SEO audit — Iraq Journey

Audit of the repository at the start of the SEO work, before any SEO change.
The working tree already held the uncommitted visual redesign; the baseline
below is that state, not the live site, unless a row says "live".

## Stack found

| Item | Finding |
| --- | --- |
| Framework | Astro 7.1.6, Tailwind CSS 4, TypeScript 6 |
| Rendering | Fully static (SSG); every route prerendered to HTML at build |
| Hosting | Vercel (`vercel.json`: `trailingSlash: false`) |
| Routing | File-based. English at bare paths, Arabic under `/ar` (`prefixDefaultLocale: false`); page components shared by locale in `src/components/pages/*Page.astro` |
| i18n | Typed content contract (`src/i18n/types.ts`), `en.ts` / `ar.ts` dictionaries; `lang`/`dir` set per locale in `Layout.astro` |
| Metadata | Central in `src/layouts/Layout.astro`: title + " \| brand" suffix, description, canonical, hreflang (en, ar, x-default), Open Graph, Twitter, robots meta |
| Structured data | `src/data/seo.ts`: TravelAgency + WebSite + WebPage + BreadcrumbList graph, TouristDestination on destination pages, FAQPage on guide pages |
| Sitemap | `@astrojs/sitemap` with hreflang alternates → `/sitemap-index.xml` + `/sitemap-0.xml` |
| robots.txt | `public/robots.txt`, allows everything, names search and AI crawlers explicitly |
| llms.txt | `public/llms.txt`, hand-maintained |
| Search Console | Verified by file `public/google298abb3fc2db10ff.html` |
| Analytics | None (and the privacy page promises none) |
| Tests / lint | No test framework, no linter configured |
| Package manager | npm (`package-lock.json`) |

## Issues

Severity: **High** hurts indexing, brand entity or trust directly; **Medium**
weakens ranking signals; **Low** polish.

| # | Issue | Severity | Affected | Impact | Resolution | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Home `<title>` and H1 did not lead with the brand (title "Private Iraq Tours with a Local Tour Guide \| Iraq Journey"; live H1 "Discover the Cradle of Civilization", redesign H1 without the brand) | High | `/`, `/ar` | Weak branded relevance for "Iraq Journey" queries | Title "Iraq Journey – Private Tours & Local Guides in Iraq", H1 "Explore Iraq with Iraq Journey.", "Discover the Cradle of Civilization" kept as the supporting line, brand-defining intro paragraph | Resolved |
| 2 | Only Tripadvisor link anywhere was Ibrahim's personal listing (d34112605), including the organisation's `sameAs` | High | All pages (JSON-LD), home, reviews | Company entity tied to the wrong profile; official listing (d33994101) unknown to search engines | Central `tripadvisor.business` / `tripadvisor.guide` in `src/data/business.ts`; `sameAs` → business listing only; business listing linked from every page's footer, contact, about-us, reviews | Superseded (15 Dec 2026): the client confirmed d33994101 is not theirs; Ibrahim's listing (d34112605) is now the only official listing, used for every link and `sameAs` |
| 3 | Company-level "5.0 on Tripadvisor" claims (home hero pill, "Tripadvisor rating" stat, reviews title "Rated 5.0 by the travellers we've guided") came from Ibrahim's listing | High | `/`, `/reviews`, `/book`, `/guide` (en+ar) | Represented a guide's reviews as the company's | Every rating now attributed to Ibrahim and linked to his listing; the number is one constant (`tripadvisor.guide.rating`) with its source date | Resolved |
| 4 | WebSite `@id` differed by locale (`/#website` vs `/ar#website`); organisation `name`/`url` changed per locale under one `@id` | Medium | All pages | Two website entities, conflicting organisation data | One `/#website` and one `/#organization`, byte-identical on every page; audited | Resolved |
| 5 | No company "About" page (`/about` is about the country) | High | — | Nothing for a brand search to land on that defines the business | New `/about-us` and `/ar/about-us` (AboutPage schema), linked from footer, llms.txt | Resolved |
| 6 | `/sitemap.xml` returned 404 (live) | Medium | Live | Conventional sitemap URL missing | Build copies the index to `/sitemap.xml`; robots.txt points there; `/sitemap-index.xml` kept | Resolved |
| 7 | `/experiences` linked from no page (orphan) | Medium | `/experiences`, `/ar/experiences` | Crawled only via sitemap, no internal equity | Footer "Explore" column links it; audit fails on any orphan | Resolved |
| 8 | Destination pages had no related-destination links | Medium | 11 × 2 destination pages | Thin internal linking between places | Related block: same-region destinations, trips, heritage, before-you-go, booking | Resolved |
| 9 | Nav and destination CTAs linked `/#plan`, a home section the redesign removed | Medium | Nav, destination pages (en+ar) | Broken fragment links | Now `/book` | Resolved |
| 10 | Organisation logo was an SVG favicon | Low | JSON-LD | Google's logo guideline expects a raster ≥112 px | `public/logo.png` 512×512 (plus `apple-touch-icon.png`) | Resolved |
| 11 | Organisation description was a vague footer line | Low | JSON-LD | Weak entity definition | Brand-defining sentence in `business.description` | Resolved |
| 12 | 404 page had two H1s (bilingual) | Low | `/404` | Heading hierarchy | Arabic block is H2 | Resolved |
| 13 | Render-blocking stylesheet (12.5 KB) on every page | Medium | All | Lab LCP on slow mobile | Stylesheet inlined (`build.inlineStylesheets: 'always'`) | Resolved |
| 14 | Hero and trip-card images over-fetched on mobile (`sizes="100vw"`, an 800 px file shown at 356 px) | Low | Home, trips | Bytes on the LCP path | Accurate `sizes`, smaller `widths`, quality 70 on cards | Resolved |
| 15 | No verification/analytics configuration | Low | — | Bing not verified; no conversion data | Env-gated (`astro:env`) Google/Bing meta and GA4/GTM; off by default | Resolved (needs IDs) |
| 16 | No automated SEO checks | Medium | — | Regressions undetected | `npm run seo:audit` | Resolved |
| 17 | `http://iraq-journey.site` → `https://iraq-journey.site` → `https://www.…`: two-hop redirect (live) | Low | Live | Small crawl cost | Vercel domain setting; see SEO_EXTERNAL_ACTIONS.md | Requires external configuration |
| 18 | No reliable per-page modification dates | Low | Sitemap | `lastmod` absent | Left out rather than invented | Not applicable |
| 19 | English pages fetch the IBM Plex Arabic 600 face (46 KB) for the "العربية" switcher label | Low | English pages | Bytes, not on the LCP path | Documented; not changed (would need a system-font fallback for one word) | Open (low) |
| 20 | Unused Carousel / Testimonials / DestinationCard components and `carousel.ts` | Low | — | Dead code | Removed | Resolved |

## What was already right

Canonicals (absolute, self-referencing, no trailing slash), reciprocal hreflang
with x-default, `lang`/`dir` per locale, per-page localized titles and
descriptions, OG images cropped to 1200×630 per page, JSON-LD escaped against
`</script>`, no self-serving review markup, 404 page `noindex`, real 404 status
(live), HTTPS and www enforced (live), trailing slashes 308 to the canonical
form (live), every page server-rendered (no client-rendered content), alt text
on every content image, robots.txt open to search and AI crawlers.

## AI crawler directives (unchanged)

`robots.txt` allows all crawlers and names these explicitly: Googlebot,
Bingbot, Google-Extended, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot,
Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Applebot,
Applebot-Extended. Effects:

- Search and answer engines (Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User,
  Claude-SearchBot/User, PerplexityBot/User, Applebot) can fetch and cite pages.
- **Training** crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended,
  and any unnamed one under `*`) are also allowed: site text may be used to
  train models. This was an existing, documented choice and was **not
  changed**; changing it needs the owner's decision.
