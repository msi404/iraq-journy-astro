/**
 * Structured data (schema.org JSON-LD) for search engines and AI answer engines.
 *
 * Only facts the site already states go in here: the brand, the WhatsApp number,
 * the Tripadvisor listing, the page copy. No invented address, coordinates,
 * founding date or social profiles, and no `aggregateRating`/`Review` built from
 * the testimonials: Google treats a business marking up reviews of itself on
 * its own site as self-serving and can penalise it. Never describe the business
 * as official or governmental; it is a private guiding company.
 */
import { whatsapp, whatsappLink } from "./contact";
import { tripadvisorProfile } from "./testimonials";
import { getContent } from "../i18n";
import { localizePath, type Locale } from "../i18n/config";

export type JsonLd = Record<string, unknown>;

const inLanguage = (locale: Locale) => (locale === "ar" ? "ar-IQ" : "en");

const abs = (site: URL, path: string) => new URL(path, site).href;

const orgId = (site: URL) => abs(site, "/#organization");
const websiteId = (site: URL, locale: Locale) => abs(site, `${localizePath(locale, "/")}#website`);

/** The tour operator itself, referenced by every page's graph. */
export function organization(locale: Locale, site: URL): JsonLd {
  const t = getContent(locale);
  return {
    "@type": "TravelAgency",
    "@id": orgId(site),
    name: t.common.brand,
    alternateName: locale === "ar" ? getContent("en").common.brand : getContent("ar").common.brand,
    url: abs(site, localizePath(locale, "/")),
    description: t.footer.description,
    logo: abs(site, "/favicon.svg"),
    image: abs(site, "/og.jpg"),
    telephone: `+${whatsapp.digits}`,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: `+${whatsapp.digits}`,
      url: whatsappLink(),
      availableLanguage: ["English", "Arabic"],
    },
    areaServed: { "@type": "Country", name: locale === "ar" ? "العراق" : "Iraq" },
    address: { "@type": "PostalAddress", addressCountry: "IQ" },
    knowsLanguage: ["en", "ar"],
    sameAs: [tripadvisorProfile],
  };
}

export function website(locale: Locale, site: URL): JsonLd {
  const t = getContent(locale);
  return {
    "@type": "WebSite",
    "@id": websiteId(site, locale),
    url: abs(site, localizePath(locale, "/")),
    name: t.common.brand,
    description: t.home.meta.description,
    inLanguage: inLanguage(locale),
    publisher: { "@id": orgId(site) },
  };
}

export interface PageSchemaInput {
  locale: Locale;
  site: URL;
  /** Absolute canonical URL of the page. */
  url: string;
  name: string;
  description: string;
  /** Absolute URL of the page's lead image. */
  image: string;
  /** schema.org WebPage subtype, e.g. "AboutPage", "ContactPage", "FAQPage". */
  type?: string;
  /** Trail below the home crumb; omit on the home page. */
  breadcrumb?: { name: string; path: string }[];
  /** Extra properties on the page node itself (e.g. `mainEntity`). */
  pageProps?: JsonLd;
  /** Extra nodes for the page graph (e.g. a destination). */
  extra?: JsonLd[];
}

/** One `@graph` with the organisation, the site, the page and anything page-specific. */
export function pageGraph(input: PageSchemaInput): JsonLd {
  const { locale, site, url, name, description, image, type = "WebPage", breadcrumb, pageProps, extra = [] } = input;
  const t = getContent(locale);

  const graph: JsonLd[] = [
    organization(locale, site),
    website(locale, site),
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: inLanguage(locale),
      isPartOf: { "@id": websiteId(site, locale) },
      about: { "@id": orgId(site) },
      primaryImageOfPage: { "@type": "ImageObject", url: image },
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
        item: abs(site, localizePath(locale, crumb.path)),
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
