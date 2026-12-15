/**
 * The business, in one place: who Iraq Journey is, where it can be reached and
 * which outside profiles belong to it. Structured data, the footer, the about
 * page, the SEO audit and llms.txt all read from here (llms.txt and robots.txt
 * by hand: keep them in step).
 *
 * Only verified facts belong in this file. Anything still waiting on the
 * business (street address, opening hours, founding year, licence number,
 * social accounts) is listed in docs/seo/SEO_EXTERNAL_ACTIONS.md, not guessed
 * here. See also `contact.ts` for the WhatsApp number in its display forms.
 */
import { whatsapp } from "./contact";

export const business = {
  /** Brand name, used as-is in both languages' entity data. */
  name: "Iraq Journey",
  nameAr: "رحلة العراق",
  /** The one-sentence definition used for the entity (structured data). */
  description:
    "Iraq Journey is an independent tour company based in Baghdad, offering private guided tours across Iraq, from Baghdad and Babylon to the mountains of North Iraq and the Mesopotamian Marshes, planned with each traveller on WhatsApp.",
  /** The production origin. Must equal `site` in astro.config.mjs. */
  origin: "https://www.iraq-journey.site",
  /** E.164, with the plus. The same number answers calls and WhatsApp. */
  telephone: `+${whatsapp.digits}`,
  /** Stated on the site: the guide and the travel desk are in Baghdad. */
  locality: "Baghdad",
  countryCode: "IQ",
  languages: ["en", "ar"] as const,
  /** Square raster logo for search engines (512×512, made from favicon.svg). */
  logo: "/logo.png",
  /** 1200×630 fallback link-preview image. */
  defaultImage: "/og.jpg",
} as const;

/**
 * The site's one official Tripadvisor listing, "Ibrahim Tour Guide" (confirmed
 * by the client, 15 December 2026). Every Tripadvisor link on the site, the
 * organisation's and Ibrahim's `sameAs`, and the rating shown all point here.
 * Every review quoted on this site (data/testimonials.ts) was left on it, and
 * the copy attributes those reviews to Ibrahim.
 *
 * Do not link "Iraq Journey Tours" (d33994101): it is not this business.
 */
export const tripadvisor = {
  name: "Ibrahim Tour Guide",
  url: "https://www.tripadvisor.com/Attraction_Review-g294001-d34112605-Reviews-Ibrahim_Tour_Guide-Baghdad_Baghdad_Province.html",
  /**
   * The listing's bubble rating, as shown in the screenshots the client
   * supplied (WhatsApp, 24 August 2026). Tripadvisor refuses automated
   * requests, so it cannot be checked from the build: re-check it by hand
   * and update `checkedOn` when it changes. Copy uses `{rating}` for it.
   */
  rating: { value: "5.0", checkedOn: "2026-08-24" },
} as const;

/**
 * Every outside profile that represents the company, for `sameAs`. Add social
 * accounts here once they exist and are confirmed by the business; none are
 * listed today because none could be verified.
 */
export const businessProfiles: readonly string[] = [tripadvisor.url];

/** The person behind the reviews, for the guide page's structured data. */
export const guide = {
  name: "Ibrahim",
  locality: "Baghdad",
  languages: ["en", "ar"] as const,
  profiles: [tripadvisor.url] as readonly string[],
} as const;
