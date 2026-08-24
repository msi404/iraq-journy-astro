import { ar } from "./ar";
import { en } from "./en";
import type { Locale } from "./config";
import type { SiteContent } from "./types";

const dictionaries: Record<Locale, SiteContent> = { en, ar };

export const getContent = (locale: Locale): SiteContent => dictionaries[locale];

/**
 * The detail page behind a destination card, if one has been written yet.
 *
 * Only the three designed screens exist so far; cards for the rest still resolve
 * to their anchor in the gallery. Callers should treat `undefined` as "no page",
 * not as an error.
 */
export const getDestinationDetail = (locale: Locale, slug: string) =>
  dictionaries[locale].destinationDetails.entries.find((entry) => entry.slug === slug);

/**
 * Pick the right plural form. Arabic distinguishes singular, dual, 3–10 and 11+;
 * English only needs one/other, which the same buckets cover.
 */
export function pluralForm(n: number): "zero" | "one" | "two" | "few" | "many" {
  if (n === 0) return "zero";
  if (n === 1) return "one";
  if (n === 2) return "two";
  if (n % 100 >= 3 && n % 100 <= 10) return "few";
  return "many";
}

export type CountTemplates = Record<ReturnType<typeof pluralForm>, string>;

export const formatCount = (n: number, templates: CountTemplates): string =>
  templates[pluralForm(n)].replace("{n}", String(n));

export * from "./config";
export type { SiteContent } from "./types";
