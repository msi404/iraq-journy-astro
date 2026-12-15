# External actions — Iraq Journey

Work that cannot be done in the codebase. Nothing here has been done; each item
needs the owner's account or a business decision.

## Before or right after deploying

1. **Deploy** the branch (Vercel). Then check on production:
   `https://www.iraq-journey.site/sitemap.xml` returns 200,
   `/about-us` and `/ar/about-us` load, `/nope` returns 404.
2. **Google Search Console** (property already verified by file):
   - Submit `https://www.iraq-journey.site/sitemap.xml`. Leave the old
     `sitemap-index.xml` submission in place; it still works.
   - URL Inspection → Request indexing for `/`, `/ar`, `/about-us`,
     `/ar/about-us`.
   - Optionally add a Domain property (DNS TXT) to see all host variants.
3. **Bing Webmaster Tools**: add the site (fastest route is "Import from
   Google Search Console"), or set `PUBLIC_BING_SITE_VERIFICATION` in Vercel
   and redeploy, then submit the sitemap. Bing also feeds ChatGPT search and
   Copilot.
4. **Redirect chain** (Vercel → Project → Domains): make
   `iraq-journey.site` redirect straight to `https://www.iraq-journey.site`,
   so `http://iraq-journey.site` takes one hop instead of two (live check
   showed http apex → https apex → https www).

## Business information needed

The site and structured data leave these out, because none of them could be
verified. Supply what applies, and it can be added to `business.ts` and the
pages:

- street address, or confirmation that it is a service-area business;
- opening/reply hours, and typical reply time on WhatsApp;
- founding year;
- tourism licence or registration number and the issuing body;
- official social media accounts;
- a public business email;
- prices or "from" prices per trip, and trip durations;
- payment and cancellation policy;
- whether "Local Guides" (plural, in the brief's About title) is accurate. The
  site otherwise names one guide, Ibrahim.

## Tripadvisor

- The official listing is **Ibrahim Tour Guide** (d34112605), confirmed by
  the client on 15 Dec 2026. "Iraq Journey Tours" (d33994101) is not this
  business and must not be linked.
- The listing returned HTTP 403 to automated checks, so the rating (5.0, from
  client screenshots dated 24 Aug 2026) could not be re-verified from here.
  Re-check it by hand.
- On the listing, add "Iraq Journey", a description matching the site's, the
  website link `https://www.iraq-journey.site/`, phone, and photos.
- Ask future guests to review the listing (the site's "Leave a review on
  Tripadvisor" link points there).

## Google Business Profile

If the business has a qualifying address or serves customers in person,
create a Google Business Profile named exactly "Iraq Journey", category
"Tour operator", website `https://www.iraq-journey.site/`, phone
+964 770 897 5788. Then add its URL to `businessProfiles` in
`src/data/business.ts`. This is the strongest signal for the branded
knowledge panel.

## Analytics

Create a GA4 property (or GTM container), but only after updating the privacy
page and deciding on consent (see SEO_MAINTENANCE.md). Then set
`PUBLIC_GA4_MEASUREMENT_ID` (or `PUBLIC_GTM_CONTAINER_ID`) in Vercel and
redeploy. In GA4, mark `whatsapp_click`, `booking_form_submit` and
`contact_form_submit` as key events.

## AI crawlers

`robots.txt` allows AI training crawlers (GPTBot, ClaudeBot,
Google-Extended, Applebot-Extended). This was not changed. If the owner
prefers to keep the site out of model training while staying visible in AI
search answers, disallow those four and keep the search/user agents
(OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot,
Googlebot, Bingbot) allowed. This is the owner's decision.

## Brand mentions

Consistent "Iraq Journey" mentions with a link to the site matter most for a
new brand:

- Profiles: Tripadvisor (both), Google Business Profile, Facebook/Instagram
  (if any), WhatsApp Business profile (add the website URL).
- Listings: Lonely Planet Thorn Tree, Reddit r/travel and r/iraq answers
  (honest, disclosed), travel-blogger collaborations, Iraqi tourism directories.
- Use the same name, phone and description everywhere.

## 30 / 60 / 90 days

**Days 1–30**
- Deploy; submit `sitemap.xml` in Search Console and Bing; request indexing
  for the home and about pages.
- Fix the apex redirect chain in Vercel.
- Complete the Tripadvisor listing (Iraq Journey name, website link, photos).
- Decide on analytics + consent; if yes, update the privacy page and set the
  GA4 ID.
- Supply the missing business information above.

**Days 31–60**
- Search Console: check that `/about-us` and the home page are indexed and that
  "Iraq Journey" queries show the site at position 1. Read the not-indexed
  reasons and fix any.
- Google Business Profile (if eligible); add it to `sameAs`.
- Ask recent guests for reviews on the Tripadvisor listing.
- Add trip durations or "from" prices once published (TouristTrip can then
  carry them).

**Days 61–90**
- Review Core Web Vitals (field data) in Search Console and compare it with
  the lab numbers in SEO_IMPLEMENTATION.md.
- Review which secondary queries (Baghdad tours, Babylon tours, Iraq tour
  guide) get impressions. Strengthen those pages with real trip detail rather
  than adding new thin pages.
- Re-run `npm run seo:audit` and a Lighthouse pass after any redesign.
