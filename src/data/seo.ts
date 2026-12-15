/**
 * Structured data (schema.org JSON-LD) for search engines and AI answer engines.
 *
 * One entity graph across the whole site. The organisation and the website are
 * the same two nodes, byte for byte, on every page in both languages, under
 * fixed identifiers (`/#organization`, `/#website`); pages point at them with
 * `isPartOf` and `publisher` instead of redefining them.
 *
 * Only facts the site states go in here: the brand, the WhatsApp number, the
 * city, the Tripadvisor listing, the page copy. No invented street address,
 * coordinates, opening hours, founding date, prices or social profiles, and no
 * `aggregateRating`/`Review` built from the testimonials: Google treats a
 * business marking up reviews of itself on its own site as self-serving, and
 * those reviews are of Ibrahim, the guide. Never describe
 * the business as official or governmental; it is a private guiding company.
 */
import { business, businessProfiles, guide } from "./business";
import { whatsappLink } from "./contact";
import { getContent } from "../i18n";
import { localizePath, type Locale } from "../i18n/config";

export type JsonLd = Record<string, unknown>;

export const inLanguage = (locale: Locale) => (locale === "ar" ? "ar-IQ" : "en");

const abs = (path: string) => new URL(path, business.origin).href;

export const ids = {
  organization: abs("/#organization"),
  website: abs("/#website"),
  logo: abs("/#logo"),
  guide: abs("/#ibrahim"),
} as const;

/**
 * The tour operator. English is the canonical form of the entity (the Arabic
 * name is an `alternateName`), so the node never changes between pages.
 */
export function organization(): JsonLd {
  return {
    "@type": "TravelAgency",
    "@id": ids.organization,
    name: business.name,
    alternateName: [business.nameAr],
    url: abs("/"),
    description: business.description,
    logo: { "@type": "ImageObject", "@id": ids.logo, url: abs(business.logo), width: 512, height: 512, caption: business.name },
    image: abs(business.defaultImage),
    telephone: business.telephone,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: business.telephone,
      url: whatsappLink(),
      availableLanguage: ["English", "Arabic"],
      areaServed: "IQ",
    },
    areaServed: { "@type": "Country", name: "Iraq" },
    address: { "@type": "PostalAddress", addressLocality: business.locality, addressCountry: business.countryCode },
    knowsLanguage: [...business.languages],
    sameAs: [...businessProfiles],
  };
}

export function website(): JsonLd {
  const en = getContent("en");
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: abs("/"),
    name: business.name,
    alternateName: business.nameAr,
    description: en.home.meta.description,
    inLanguage: ["en", "ar-IQ"],
    publisher: { "@id": ids.organization },
  };
}

export interface PageSchemaInput {
  locale: Locale;
  /** Absolute canonical URL of the page. */
  url: string;
  name: string;
  description: string;
  /** Absolute URL of the page's 1200×630 link-preview image. */
  image: string;
  /** schema.org WebPage subtype, e.g. "AboutPage", "ContactPage", "FAQPage". */
  type?: string;
  /** Trail below the home crumb; omit on the home page. */
  breadcrumb?: { name: string; path: string }[];
  /** Extra properties on the page node itself (e.g. `mainEntity`, `about`). */
  pageProps?: JsonLd;
  /** Extra nodes for the page graph (e.g. a destination). */
  extra?: JsonLd[];
}

/** One `@graph` with the organisation, the site, the page and anything page-specific. */
export function pageGraph(input: PageSchemaInput): JsonLd {
  const { locale, url, name, description, image, type = "WebPage", breadcrumb, pageProps, extra = [] } = input;
  const t = getContent(locale);

  const graph: JsonLd[] = [
    organization(),
    website(),
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: inLanguage(locale),
      isPartOf: { "@id": ids.website },
      publisher: { "@id": ids.organization },
      primaryImageOfPage: { "@type": "ImageObject", url: image, width: 1200, height: 630 },
      ...(breadcrumb?.length ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
      ...pageProps,
    },
  ];

  if (breadcrumb?.length) {
    const trail = [{ name: t.common.brand, path: "/" }, ...breadcrumb];
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: trail.map((crumb, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: crumb.name,
        item: abs(localizePath(locale, crumb.path)),
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": [...graph, ...extra] };
}

/** A destination detail page: the place itself, inside Iraq. */
export function touristDestination(opts: {
  url: string;
  name: string;
  description: string;
  image: string;
  locale: Locale;
}): JsonLd {
  return {
    "@type": "TouristDestination",
    "@id": `${opts.url}#destination`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    image: opts.image,
    containedInPlace: { "@type": "Country", name: opts.locale === "ar" ? "العراق" : "Iraq" },
    subjectOf: { "@id": `${opts.url}#webpage` },
  };
}

/** A heritage site as it appears in a list; `url` is its destination page when one exists. */
export function touristAttraction(opts: { name: string; description: string; image?: string; url?: string }): JsonLd {
  return {
    "@type": "TouristAttraction",
    name: opts.name,
    description: opts.description,
    ...(opts.image ? { image: opts.image } : {}),
    ...(opts.url ? { url: opts.url } : {}),
    containedInPlace: { "@type": "Country", name: "Iraq" },
  };
}

/**
 * A sample trip from /trips. Route stops become the itinerary. No `offers`:
 * the site publishes no prices, and a price-less Offer would be filler.
 */
export function touristTrip(opts: {
  url: string;
  name: string;
  description: string;
  stops: string[];
  image?: string;
  locale: Locale;
}): JsonLd {
  return {
    "@type": "TouristTrip",
    "@id": opts.url,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    inLanguage: inLanguage(opts.locale),
    ...(opts.image ? { image: opts.image } : {}),
    provider: { "@id": ids.organization },
    itinerary: {
      "@type": "ItemList",
      itemListElement: opts.stops.map((stop, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "Place", name: stop },
      })),
    },
  };
}

/** What the company sells, for the about and trips pages. */
export function guidedTourService(locale: Locale, opts: { name: string; description: string }): JsonLd {
  return {
    "@type": "Service",
    "@id": abs(`${localizePath(locale, "/about-us")}#service`),
    serviceType: locale === "ar" ? "جولات سياحية خاصة مع مرشد" : "Private guided tours",
    name: opts.name,
    description: opts.description,
    provider: { "@id": ids.organization },
    areaServed: { "@type": "Country", name: "Iraq" },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: whatsappLink(),
      servicePhone: { "@type": "ContactPoint", telephone: business.telephone },
      availableLanguage: ["English", "Arabic"],
    },
  };
}

/**
 * Ibrahim, the guide. His Tripadvisor listing is his `sameAs`, which keeps the
 * reviews attributed to him in the graph rather than to the company.
 */
export function guidePerson(image?: string): JsonLd {
  return {
    "@type": "Person",
    "@id": ids.guide,
    name: guide.name,
    jobTitle: "Tour guide",
    worksFor: { "@id": ids.organization },
    homeLocation: { "@type": "City", name: guide.locality },
    knowsLanguage: [...guide.languages],
    ...(image ? { image } : {}),
    sameAs: [...guide.profiles],
  };
}

/**
 * Questions and answers for an `FAQPage` node's `mainEntity`. Google only shows
 * FAQ rich results for a few site types now; AI answer engines still read it.
 */
export function faqEntities(items: { question: string; answer: string }[]): JsonLd[] {
  return items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  }));
}

/**
 * Serialise for a `<script type="application/ld+json">`: escape `<` so page
 * copy can never close the script element, and the two JS line separators.
 */
export const serializeJsonLd = (data: JsonLd): string =>
  JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(new RegExp(String.fromCharCode(0x2028), "g"), "\\u2028")
    .replace(new RegExp(String.fromCharCode(0x2029), "g"), "\\u2029");
