# SEO maintenance — Iraq Journey

Run before every deploy:

```sh
npm run check          # TypeScript / Astro diagnostics
npm run build          # writes dist/, including sitemap.xml
npm run seo:audit      # fails on any SEO regression
```

To also check live status codes (404 for unknown routes, 200 for every sitemap
URL), serve the build and point the audit at it:

```sh
npx astro preview --port 4400
npm run seo:audit -- --base http://localhost:4400
```

The audit (`scripts/seo-audit.mjs`) fails on: missing or duplicate titles and
descriptions, the brand twice in a title, wrong `lang`/`dir`, a canonical that
is not absolute and self-referencing, missing or non-reciprocal hreflang,
missing OG/Twitter tags or images, anything but one H1, thin pages, JSON-LD
that does not parse, an organisation or website node that differs between
pages, `sameAs` without the Tripadvisor listing, Review or
AggregateRating markup, unknown Tripadvisor URLs, broken internal links or
fragments, trailing-slash links, localhost references, noindex anywhere but the
404 page, sitemap URLs that are missing or not canonical, indexable pages
missing from the sitemap, orphan pages, robots.txt not pointing at
`/sitemap.xml`, and `business.origin` differing from `site` in
`astro.config.mjs`.

## Adding a page

1. Create the page component in `src/components/pages/` taking `locale`.
2. Add a route file in `src/pages/` **and** `src/pages/ar/` (hreflang needs both).
3. Add its copy, including `meta: { title, seoTitle?, description }`, to the
   `SiteContent` type and to both `en.ts` and `ar.ts`.
   - `seoTitle` is what appears in search; " | Iraq Journey" is appended
     unless it already contains the brand.
   - Keep titles under ~60 characters and descriptions 120–160.
4. Render it in `<Layout>` with `path` (the unlocalized path), `image` and
   `imageAlt`, and a `schema` prop if the page has a natural type.
5. Link it from at least one other page (the audit fails orphans) and, if it
   is a top-level page, from the footer.
6. Add it to `public/llms.txt`.
7. Build and run `npm run seo:audit`.

The sitemap picks the page up automatically.

## Adding a destination

Add the card to `destinations` and the detail page to
`destinationDetails.entries` in both `src/i18n/en.ts` and `src/i18n/ar.ts`,
with the same `slug`. The route (`src/pages/destinations/[slug].astro` and
its Arabic twin), the TouristDestination schema, the related-destination links
and the sitemap entry are all generated from those entries.

## Adding a trip

Add it to the trips in the i18n dictionaries. `TripsPage` emits a
`TouristTrip` for each, with stops split from `route` on `→`, `←` or `·`.
Do not add prices or `offers` unless the business publishes a real price.

## Business facts

Change them in **one** place, `src/data/business.ts`:

- name, origin, telephone (from `contact.ts`), city;
- the Tripadvisor listing: `tripadvisor` (Ibrahim Tour Guide, d34112605, the
  site's only official listing; never link d33994101, which is not this
  business);
- the guide's rating and the date it was checked;
- `businessProfiles`, the organisation's `sameAs`.

When the company gets a verified social profile or Google Business Profile,
add the URL to `businessProfiles`; it then appears in `sameAs` on every page.
Only add profiles the business controls.

## Reviews and ratings

- Testimonials (`src/data/testimonials.ts`) are quotations from **Ibrahim's**
  Tripadvisor listing. They are shown verbatim; the build checks that excerpts
  match the source text. Keep the attribution to Ibrahim.
- The rating shown on the site is `tripadvisor.rating.value`, inserted
  wherever copy says `{rating}`. Re-check it on Tripadvisor and update
  `value` and `checkedOn` together.
- Do not add `Review` or `AggregateRating` structured data for the company:
  the reviews are of Ibrahim, and Google ignores
  self-served review markup for local businesses anyway. The audit fails it.

## Images

Use `astro:assets` `<Image>` with descriptive `alt` in both languages, real
`width`/`height` (automatic for imported files), a `sizes` that matches the
rendered width, and `loading="eager"` + `fetchpriority="high"` only on the
first, largest image of a page. Keep photographer credits and licence links
(footer and destination pages) whenever a credited photo is used. No AI
renders presented as photos of Iraq.

## Analytics

Off unless `PUBLIC_GA4_MEASUREMENT_ID` or `PUBLIC_GTM_CONTAINER_ID` is set in
the hosting environment (see `.env.example`). Before setting either:

1. Update the privacy page, which currently says the site uses no analytics
   and sets no cookies.
2. Decide on consent. The loader starts with every consent type **denied**
   (Google consent mode), so no analytics cookie is set and GA4 gets only
   cookieless pings. For full measurement, add a consent banner that calls
   `gtag('consent', 'update', { analytics_storage: 'granted' })` when a
   visitor accepts.

To track a new element, add `data-track="event_name"` (and optional
`data-track-*` attributes) to it; `src/scripts/track.ts` handles the rest.
Never send hrefs, form values or free text.

## Monthly checks

- Search Console: Pages report (not-indexed reasons), Core Web Vitals,
  "Iraq Journey" query impressions and position, sitemap status.
- Bing Webmaster Tools: index coverage.
- Tripadvisor: re-check the guide's rating; reply to new reviews on the
  listing.
- `npm run seo:audit` on the current `main`.
