import type { IconName } from "../components/icon-names";
import type { GalleryKey } from "../data/gallery";
import type { ImageKey } from "../data/images";
import type { PictureKey } from "../data/pictures";

/**
 * The full string contract for one locale. Both `en.ts` and `ar.ts` are declared
 * `satisfies SiteContent`, so anything missing or misspelled in a translation
 * fails `astro check` rather than shipping as a blank or an English fallback.
 */

/** One WhatsApp call to action. */
export interface WhatsAppCta {
  label: string;
  ariaLabel: string;
  /** Prefills the composer; WhatsApp leaves it unsent. */
  message: string;
}

export interface NavLink {
  label: string;
  /** Locale-neutral path; run through `localizePath` at render time. */
  path: string;
}

export interface Meta {
  /** The page's short name — also shown on screen in breadcrumbs and hand-offs. */
  title: string;
  /**
   * The search-result headline (`<title>`, og:title), before the " | brand"
   * suffix. Written around what people actually search for; keep the whole
   * thing, suffix included, near 60 characters so Google does not truncate it.
   * A title that already names the brand is used as written, with no suffix.
   */
  seoTitle: string;
  /** Meta description: the search-result snippet, ~140–160 characters. */
  description: string;
}

export interface SelectGroup {
  label: string;
  /** `value` is a locale-neutral key so query strings survive a language switch. */
  options: { value: string; label: string }[];
}

export interface Destination {
  slug: string;
  /**
   * Optional as a pair. Ashur has no photograph in the library and no honest
   * stand-in, so its card draws a panel instead of borrowing another site's
   * skyline. See `DestinationCard`.
   */
  image?: ImageKey;
  alt?: string;
  name: string;
  overline: string;
  /** Display label for the region chip. */
  region: string;
  regionKey: string;
  interestKeys: string[];
  climateKey: string;
  excerpt: string;
  meta: { label: string; value: string };
  cta: string;
  featured?: boolean;
}

/**
 * One destination detail page — the screen a gallery or featured card opens.
 *
 * The three Stitch screens (Baghdad, Erbil, The Marshes) each invented their own
 * chrome: Baghdad centred its hero and dropped a gold rule under the headline,
 * Erbil pinned a chip to the bottom-left and added a highlights row, the Marshes
 * hung a floating UNESCO plaque off the narrative image and put two CTAs in the
 * hero. Rather than three page templates, the parts that actually differ are
 * data — alignment, badge and highlight subjects — and one template renders them.
 */
export interface DestinationDetail {
  /** Matches the `slug` on the gallery/featured card that links here. */
  slug: string;
  meta: Meta;
  hero: {
    /** Region pill above the title. */
    chip: string;
    overline: string;
    /** Not always the place name — the Marshes screen leads with its epithet. */
    title: string;
    lead: string;
    /** Optional as a pair: without one the hero renders as a plain deep band. */
    image?: ImageKey;
    alt?: string;
  };
  narrative: {
    overline: string;
    title: string;
    /** One entry per paragraph. */
    body: string[];
    link: NavLink;
    /**
     * Optional as a set: a place we have no honest photograph of runs the
     * narrative as a single centred column rather than pairing the copy with
     * somebody else's landscape.
     */
    image?: ImageKey;
    alt?: string;
    /**
     * Frame for the narrative image. Pick the ratio the source file is closest
     * to — `object-cover` will otherwise crop a panorama down to its middle
     * third. Portrait reads as a city page, landscape as a landscape.
     */
    aspect?: "3/4" | "4/5" | "4/3" | "16/9";
    /** The plaque that overlaps the image. Baghdad's screen deliberately has none. */
    badge?: { icon: IconName; value: string; label: string };
  };
  /**
   * The three-up photo row. Optional: a city we have no honest photography for
   * gets `facts` instead of three cards captioned with somebody else's place.
   */
  highlights?: {
    title: string;
    lead: string;
    cards: {
      category: string;
      title: string;
      blurb: string;
      image: ImageKey;
      alt: string;
      /** Crop anchor, where centring the image would miss the subject. */
      focus?: "top" | "center" | "bottom";
    }[];
  };
  /**
   * Icon cards — what a visitor needs to know rather than what the place looks
   * like. Carries the pages the photo library cannot, and earns its place on a
   * pilgrimage city regardless.
   */
  facts?: {
    title: string;
    lead: string;
    items: { icon: IconName; title: string; blurb: string }[];
  };
}

/**
 * The four planning screens — visa, safety, seasons, transport.
 *
 * Every one of them carried the same "Journey Guide" rail in the Stitch export
 * and then diverged completely below it, so the rail and the hero are shared
 * chrome (`PlanShell`) and each page's body is typed on its own terms rather
 * than forced through one generic block list.
 */
export interface PlanHero {
  overline: string;
  title: string;
  lead: string;
}

/** A card with an icon, a heading and a paragraph. Used across all four pages. */
export interface PlanCard {
  icon: IconName;
  title: string;
  blurb: string;
  /** Small pill above the title, e.g. "Fastest option". */
  chip?: string;
}

export interface PlanSection {
  title: string;
  /** One entry per paragraph. */
  body: string[];
}

/**
 * One sample itinerary. Trips are planned one-to-one on WhatsApp; these are
 * starting points, not packages.
 *
 * `duration` and `priceFrom` are optional on purpose: the redesign drew them as
 * [DAYS] and [PRICE] placeholders, and until the business confirms real figures
 * the card simply leaves them out rather than shipping a bracket or a guess.
 */
export interface Trip {
  id: string;
  /** Locale-neutral filter key. */
  region: "central" | "kurdistan" | "south" | "across";
  regionLabel: string;
  /** Extra chip, e.g. "Good first trip". */
  tag?: string;
  /** e.g. "5 days", "Day trip". */
  duration?: string;
  title: string;
  /** "Baghdad → Babylon → Samarra" — the stops in order. */
  route: string;
  highlights: string[];
  /** Starting price per person, already formatted. */
  priceFrom?: string;
  image: PictureKey;
  alt: string;
}

/** Copy for the cobalt closing band every redesigned page ends on. */
export interface CtaBandCopy {
  title: string;
  /** The WhatsApp button. */
  primaryCta: string;
  /** The link to the trip form. */
  secondaryCta: string;
}

/** The guide's introduction, shared by the home page and `/guide`. */
export interface GuideIntro {
  overline: string;
  title: string;
  /**
   * A few sentences in the guide's own voice. Optional until he writes them —
   * the redesign left a placeholder here, and an invented biography is worse
   * than none.
   */
  body?: string;
  facts: { label: string; value: string }[];
  primaryCta: string;
  alt: string;
}

/** A question with a short, real answer and a link to the long version. */
export interface QuickAnswer {
  question: string;
  answer: string;
  /** Locale-neutral path of the page that answers it in full. */
  path?: string;
}

export interface HeritageSite {
  name: string;
  /** Set where a `/destinations/{slug}` page exists; the tile becomes a link. */
  slug?: string;
  inscribed: string;
  blurb: string;
  /** Optional as a pair, as on `Destination`: Ashur has no photograph. */
  image?: ImageKey;
  alt?: string;
  span: "wide" | "narrow";
}

export interface SiteContent {
  common: {
    brand: string;
    /** Short form used in `<title>` suffixes. */
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    homeLabel: string;
    /** Landmark label distinguishing the main nav from the footer navs. */
    primaryNavLabel: string;
    /** Label under the scroll indicator on photo heroes. */
    scrollLabel: string;
    /** e.g. "اقرأ هذه الصفحة بالإنجليزية" — announced to screen readers. */
    switchLanguage: string;
    /**
     * The two WhatsApp CTAs. The number itself lives in `data/contact.ts`;
     * `message` prefills the composer, and each opens a different conversation:
     * `chat` is the floating "ask us anything" button, `book` is the booking
     * CTA in the header and on every page's closing block.
     *
     * `ariaLabel` must start with the visible `label` — it overrides it for
     * screen readers.
     */
    whatsapp: {
      chat: WhatsAppCta;
      book: WhatsAppCta & {
        /** Copy for the standalone booking panel (`BookNowPrompt`). */
        prompt: { title: string; lead: string };
      };
    };
  };

  nav: NavLink[];

  /**
   * The trip album. Order and the photographs themselves live in
   * `data/gallery.ts`; only the words are here. `photos` is keyed by
   * `GalleryKey`, so a picture added to the album fails `astro check` in both
   * locales until it has been described in both.
   */
  gallery: {
    overline: string;
    title: string;
    lead: string;
    /** Names the carousel for screen readers. */
    label: string;
    previous: string;
    next: string;
    /** Per-slide label; `{n}` and `{total}` are substituted at render. */
    slideLabel: string;
    photos: Record<GalleryKey, { alt: string; caption: string }>;
  };

  /**
   * Chrome for the guest-review widget. The reviews themselves are quotations
   * and live locale-neutral in `data/testimonials.ts` — only the framing is
   * translated; quotes render as written, in the reviewer's own language.
   */
  testimonials: {
    overline: string;
    title: string;
    lead: string;
    /** e.g. "5.0 on Tripadvisor" — next to the bubble row. */
    ratingLabel: string;
    /** Tells Arabic readers the quotes stay in their original language. */
    sourceNote: string;
    /** Label of the outbound link to the Tripadvisor profile. */
    profileCta: string;
    regionLabel: string;
    /** Per-slide label; `{n}` and `{total}` substituted at render. */
    slideLabel: string;
    previous: string;
    next: string;
  };

  /**
   * The booking page. There is no reservation backend: the form composes a
   * structured WhatsApp message (labels below become the message's field
   * names), so every string here is visitor-facing twice — once on screen,
   * once in the chat.
   */
  book: {
    meta: Meta;
    hero: { overline: string; title: string; lead: string };
    form: {
      title: string;
      lead: string;
      nameLabel: string;
      destination: SelectGroup;
      month: SelectGroup;
      nights: SelectGroup;
      party: SelectGroup;
      /** Multi-select chips; each picked label joins the message. */
      interests: SelectGroup;
      /** Small hint after the interests legend, e.g. "Pick any". */
      interestsHint: string;
      notesLabel: string;
      notesPlaceholder: string;
      submit: string;
      /** Explains that submitting opens WhatsApp and nothing sends itself. */
      note: string;
      /** First line of the composed WhatsApp message. */
      messageIntro: string;
    };
    steps: { title: string; items: { title: string; blurb: string }[] };
    aside: { title: string; blurb: string; alt: string };
    /** The live preview of the WhatsApp message beside the form. */
    preview: { label: string; hint: string; desk: string; send: string };
    faq: { overline: string; title: string; items: QuickAnswer[] };
  };

  footer: {
    description: string;
    columns: { heading: string; links: NavLink[] }[];
    /** Heading of the contact column; the WhatsApp number heads its links. */
    contactHeading: string;
    /** e.g. "WhatsApp {number}" — `{number}` is replaced with the display number. */
    whatsappLabel: string;
    /** Link text for the site's Tripadvisor listing (Ibrahim's). */
    tripadvisorLabel: string;
    privacyLabel: string;
    owner: string;
    rights: string;
    /** Attribution for third-party imagery. Contains anchor markup, so it is rendered with set:html. */
    imageCredit: string;
  };

  /**
   * The home page, rebuilt around one idea: a real local guide, proven by real
   * travellers. Order follows the redesign canvas — hero and proof, sample
   * trips, trip photos, the guide, destinations, how it works, reviews, quick
   * answers, closing call to action.
   */
  home: {
    meta: Meta;
    hero: {
      /** Supporting line above the headline ("Discover the Cradle of Civilization"). */
      tagline: string;
      /** The headline in two parts; the second is set in a quieter grey. */
      title: string;
      titleMuted: string;
      lead: string;
      primaryCta: string;
      secondaryCta: string;
      alt: string;
      /** Place label pinned to the hero photo. */
      caption: string;
      /** The proof row under the photo. Only figures the business can stand behind. */
      /** `source: "tripadvisor"` links the figure to Ibrahim's listing, where it comes from. */
      stats: { value: string; label: string; source?: "tripadvisor" }[];
    };
    trips: {
      overline: string;
      title: string;
      lead: string;
      /** Ids from `trips.items`, in display order; the first is the large card. */
      featured: string[];
      customTitle: string;
      customLead: string;
      allCta: string;
      customCta: string;
    };
    photos: { overline: string; title: string; allCta: string };
    guide: GuideIntro & { secondaryCta: string };
    destinations: {
      overline: string;
      title: string;
      lead: string;
      items: { slug: string; name: string; region: string; blurb: string; image: PictureKey; alt: string }[];
      cta: string;
      ctaNote: string;
    };
    how: {
      overline: string;
      title: string;
      primaryCta: string;
      secondaryCta: string;
    };
    reviews: {
      /** Under the big 5.0 — no review count until the business confirms one. */
      ratingNote: string;
      cta: string;
    };
    before: {
      overline: string;
      title: string;
      lead: string;
      leadLink: string;
      cta: string;
      items: QuickAnswer[];
    };
    closing: CtaBandCopy & { note: string };
  };

  /** `/trips` — the sample itineraries. */
  /** `/guide` — the page about Ibrahim. Bio copy waits on Ibrahim himself. */
  guide: {
    meta: Meta;
    hero: { overline: string; title: string; lead: string };
    glance: {
      overline: string;
      title: string;
      facts: { label: string; value: string }[];
      cta: string;
    };
    reviews: { overline: string; title: string; cta: string };
    work: { overline: string; title: string; photos: GalleryKey[]; cta: string };
    closing: CtaBandCopy & { lead: string };
  };

  /** `/reviews` — every testimonial and every trip photograph. */
  reviews: {
    meta: Meta;
    hero: { overline: string; title: string; lead: string; writeCta: string };
    featuredLabel: string;
    allLabel: string;
    note: string;
    /** `showAll` takes `{n}`, the photo count. */
    photos: { overline: string; title: string; lead: string; showAll: string };
    closing: CtaBandCopy & { lead: string };
  };

  trips: {
    meta: Meta;
    hero: { overline: string; title: string; lead: string };
    list: {
      overline: string;
      title: string;
      /** Names the filter group for screen readers. */
      filterLabel: string;
      filters: { value: "all" | Trip["region"]; label: string }[];
      /** "From {price} per person". */
      priceLabel: string;
      askCta: string;
      /** Prefills the WhatsApp message; `{trip}` is replaced with the title. */
      askMessage: string;
      customTitle: string;
      customLead: string;
      customCta: string;
    };
    items: Trip[];
    included: {
      overline: string;
      title: string;
      lead: string;
      items: { title: string; blurb: string }[];
    };
    closing: CtaBandCopy & { lead: string };
  };

  destinations: {
    meta: Meta;
    /** `alt` describes the link-preview image; the hero itself is an ink band. */
    hero: { overline: string; title: string; lead: string; alt: string };
    /** Names the hero's jump links for screen readers. */
    jumpLabel: string;
    /** Section order and copy; cards are the `list` entries with that `regionKey`. */
    regions: { key: string; title: string; lead: string }[];
    list: Destination[];
    /** The six World Heritage sites, listed from `heritage.sites`. */
    unesco: { overline: string; title: string; lead: string; chip: string };
    closing: CtaBandCopy & { lead: string };
  };

  /** `/destinations/{slug}` — the page behind a destination card. */
  destinationDetails: {
    /** Breadcrumb link back to the gallery. */
    backToAll: string;
    /** Hero actions. Shared, so every detail page offers the same next step. */
    heroPrimaryCta: NavLink;
    heroSecondaryCta: NavLink;
    closing: {
      overline: string;
      title: string;
      lead: string;
      primaryCta: NavLink;
      secondaryCta: NavLink;
    };
    /** Links under every destination: neighbours in the region, then planning. */
    related: {
      title: string;
      destinationsLabel: string;
      planLabel: string;
      plan: NavLink[];
    };
    entries: DestinationDetail[];
  };

  /**
   * `/about-us` — the company itself (`/about` is about the country). Every
   * statement here is one the site already makes elsewhere; nothing about
   * founding, licences or team size until the business supplies it.
   */
  aboutUs: {
    meta: Meta;
    hero: { overline: string; title: string; lead: string };
    services: { overline: string; title: string; lead: string; items: { title: string; blurb: string }[] };
    regions: { overline: string; title: string; lead: string; cta: string };
    guide: { overline: string; title: string; body: string; cta: string };
    booking: { overline: string; title: string; cta: string };
    facts: {
      overline: string;
      title: string;
      items: { label: string; value: string }[];
      tripadvisorGuide: string;
      photosNote: string;
      photosCta: string;
    };
    closing: CtaBandCopy & { lead: string };
  };

  /**
   * `/privacy` — what this site does with what you do on it.
   *
   * The copy describes the behaviour actually in this repository: no analytics,
   * no cookies, no third-party requests, a search that runs through the URL and
   * a contact form that hands off to your own mail app. If any of that changes,
   * this page changes with it — and the two bracketed placeholders (the body
   * responsible, and whoever hosts the site) must be filled in and the whole
   * thing read by someone qualified before it is published.
   */
  privacy: {
    meta: Meta;
    hero: { overline: string; title: string; lead: string };
    updatedLabel: string;
    updated: string;
    sections: { title: string; body: string[]; items?: string[] }[];
    closing: { title: string; lead: string; cta: NavLink };
  };

  /**
   * `/contact` — the page six links in the footer and two CTAs already point at.
   *
   * Every address, number and handle here is a placeholder. Contact details for
   * a real ministry are not something to invent, so they live in content where
   * they can be swapped in one place before the site goes anywhere near live.
   */
  contact: {
    meta: Meta;
    hero: { overline: string; title: string; lead: string };
    /** The two channel cards under the hero. */
    quick: {
      whatsapp: { label: string; chip: string; note: string };
      call: { label: string; note: string };
    };
    form: {
      title: string;
      lead: string;
      /** Follows the lead as a link to the trip form. */
      leadLink: string;
      privacyLink: string;
      nameLabel: string;
      emailLabel: string;
      topicLabel: string;
      messageLabel: string;
      submit: string;
      topics: { value: string; label: string }[];
      /** First line of the WhatsApp message the form composes. */
      messageIntro: string;
      /** Sits under the button: what happens after you press it. */
      note: string;
    };
    channels: {
      title: string;
      /** Label of the per-topic WhatsApp link on every channel card. */
      cta: string;
      /** `id` is the anchor the footer links land on, e.g. `/contact#press`. */
      items: {
        id: string;
        icon: IconName;
        title: string;
        blurb: string;
      }[];
    };
    /** The ink card that sends trip planners to /book. */
    planning: { overline: string; title: string; cta: string };
    office: {
      title: string;
      items: { icon: IconName; label: string; value: string }[];
      /** The Tigris photo on the "based in" card. */
      alt: string;
    };
    closing: CtaBandCopy;
  };

  /**
   * `/about` — the country itself, for a visitor who knows the name and little
   * else. No Stitch screen exists for this one; it follows the house patterns.
   */
  about: {
    meta: Meta;
    hero: { overline: string; title: string; lead: string; image: ImageKey; alt: string };
    /** Alternating copy-and-image blocks. */
    chapters: {
      overline: string;
      title: string;
      body: string[];
      image: ImageKey;
      alt: string;
    }[];
    facts: {
      overline: string;
      title: string;
      lead: string;
      items: { icon: IconName; label: string; value: string; note?: string }[];
    };
    closing: { overline: string; title: string; lead: string; primaryCta: NavLink; secondaryCta: NavLink };
  };

  /** `/experiences` — the ways to spend the days, rather than the places. */
  experiences: {
    meta: Meta;
    hero: { overline: string; title: string; lead: string; image: ImageKey; alt: string };
    intro: { title: string; body: string[] };
    /** Rendered with the same card as the destination highlights. */
    cards: {
      category: string;
      title: string;
      blurb: string;
      image: ImageKey;
      alt: string;
      /** Crop anchor, where centring the image would miss the subject. */
      focus?: "top" | "center" | "bottom";
    }[];
    closing: { overline: string; title: string; lead: string; primaryCta: NavLink; secondaryCta: NavLink };
  };

  /** `/plan/*` — the four planning pages behind "Plan your trip". */
  plan: {
    /**
     * `/plan` — "Before you go": short, real answers to the four questions
     * everyone asks, each section linking to its full article below `/plan/`.
     */
    hub: {
      meta: Meta;
      hero: { overline: string; title: string; lead: string };
      /** Heading of the in-page table of contents. */
      tocLabel: string;
      askCta: string;
      /** Link from a short answer to its full article. */
      readMore: string;
      sections: {
        id: string;
        title: string;
        intro: string;
        /** Locale-neutral path of the full article. */
        path: string;
        items: QuickAnswer[];
        /** Season cards; the "When to visit" section only. */
        seasons?: { months: string; name: string; blurb: string }[];
        /** Show the solo-traveller review beside the safety answers. */
        quote?: boolean;
        callout: { title: string; lead: string; cta: string; target: "whatsapp" | "book" };
      }[];
      quoteSource: string;
      closing: CtaBandCopy & { lead: string };
    };
    /** The shared rail. `path` is locale-neutral and matched against the URL. */
    nav: {
      heading: string;
      blurb: string;
      /** Label over the next-step hand-off at the foot of each planning page. */
      nextLabel: string;
      items: { icon: IconName; label: string; path: string }[];
    };
    /** Shown on every planning page: rules change, verify before you travel. */
    disclaimer: string;
    visa: {
      meta: Meta;
      hero: PlanHero;
      intro: PlanSection;
      routes: {
        voa: PlanCard & { requirements: string[] };
        evisa: PlanCard & { cta: NavLink };
      };
      embassy: PlanCard & { cta: NavLink };
      faq: { title: string; items: { question: string; answer: string }[] };
    };
    safety: {
      meta: Meta;
      hero: PlanHero;
      landscape: PlanSection & { cards: PlanCard[] };
      customs: PlanSection & { items: { title: string; blurb: string }[] };
      emergency: { title: string; note: string; lines: { label: string; number: string }[] };
      tips: { title: string; items: PlanCard[] };
    };
    when: {
      meta: Meta;
      hero: PlanHero;
      intro: PlanSection;
      seasons: {
        icon: IconName;
        chip: string;
        name: string;
        months: string;
        body: string;
        climate: { place: string; range: string }[];
        /** Only the two headline seasons carry a photograph. */
        image?: ImageKey;
        alt?: string;
        caption?: { place: string; title: string };
        highlights?: PlanCard[];
      }[];
      offSeason: {
        icon: IconName;
        name: string;
        months: string;
        body: string;
        listTitle: string;
        items: string[];
      }[];
    };
    transport: {
      meta: Meta;
      hero: PlanHero;
      intro: PlanSection;
      modes: (PlanCard & { cta?: NavLink; apps?: string[] })[];
      times: {
        title: string;
        lead: string;
        columns: { route: string; flight: string; car: string; train: string };
        /** `null` renders as an em dash: no such service on that route. */
        rows: { route: string; flight: string | null; car: string | null; train: string | null }[];
      };
    };
  };

  heritage: {
    meta: Meta;
    hero: { overline: string; title: string; lead: string; alt: string; scrollLabel: string };
    bento: { overline: string; title: string; lead: string };
    sites: HeritageSite[];
    timeline: {
      overline: string;
      title: string;
      entries: { year: string; title: string; blurb: string }[];
    };
    conservation: {
      overline: string;
      title: string;
      lead: string;
      pillars: { icon: IconName; title: string; blurb: string }[];
      statValue: string;
      statBlurb: string;
      alt: string;
    };
    callout: {
      overline: string;
      title: string;
      lead: string;
      /** Links to the destinations gallery — the callout has no map of its own. */
      primaryCta: string;
    };
  };
}
