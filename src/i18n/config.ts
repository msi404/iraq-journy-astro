export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeMeta: Record<Locale, { dir: "ltr" | "rtl"; label: string; ogLocale: string }> = {
  en: { dir: "ltr", label: "English", ogLocale: "en_US" },
  ar: { dir: "rtl", label: "العربية", ogLocale: "ar_IQ" },
};

export const dirFor = (locale: Locale) => localeMeta[locale].dir;

/**
 * Build a locale-aware href.
 *
 * `getRelativeLocaleUrl` from `astro:i18n` drops fragments, and most of our nav
 * points at sections ("/#plan"), so the hash is split off and reattached here.
 *
 *   localizePath("ar", "/")             -> "/ar/"
 *   localizePath("ar", "/destinations") -> "/ar/destinations"
 *   localizePath("ar", "/#plan")        -> "/ar/#plan"
 *   localizePath("en", "/#plan")        -> "/#plan"
 */
export function localizePath(locale: Locale, path: string): string {
  const [rawPath, hash] = path.split("#");
  const clean = rawPath === "/" ? "" : rawPath.replace(/\/+$/, "");
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  const base = `${prefix}${clean}` || "/";
  return hash ? `${base}#${hash}` : base;
}

/**
 * Localise an internal path, pass an absolute URL through untouched. The visa
 * page links the ministry's own portal, and `localizePath` would otherwise turn
 * that into "/ar/https://…".
 */
export const resolveHref = (locale: Locale, path: string): string =>
  /^https?:\/\//.test(path) ? path : localizePath(locale, path);

/** The path of the current page, stripped of any locale prefix. */
export function unlocalizePath(pathname: string): string {
  for (const locale of locales) {
    if (locale === defaultLocale) continue;
    if (pathname === `/${locale}` || pathname === `/${locale}/`) return "/";
    if (pathname.startsWith(`/${locale}/`)) return pathname.slice(locale.length + 1);
  }
  return pathname || "/";
}

/** The other locale — used by the language switcher. */
export const otherLocale = (locale: Locale): Locale => (locale === "en" ? "ar" : "en");
