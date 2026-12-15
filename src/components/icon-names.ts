/**
 * Lives in its own module so plain `.ts` files (the i18n content) can reference
 * icon names without importing from an `.astro` component.
 */
export type IconName =
  | "arrow-forward"
  | "arrow-right"
  | "arrow-up-right"
  | "plus"
  | "minus"
  | "search"
  | "location"
  | "history"
  | "payments"
  | "visa"
  | "safety"
  | "calendar"
  | "transport"
  | "language"
  | "menu"
  | "close"
  | "send"
  | "book"
  | "restaurant"
  | "verified"
  | "eco"
  | "map"
  | "play"
  | "check"
  | "flight"
  | "lightbulb"
  | "phone"
  | "snowflake"
  | "sprout"
  | "sun"
  | "train"
  | "facebook"
  | "instagram"
  | "twitter"
  | "whatsapp";

/** Icons that point somewhere and must mirror in RTL. */
export const directionalIcons: ReadonlySet<IconName> = new Set<IconName>([
  "arrow-forward",
  "arrow-right",
  "arrow-up-right",
  "send",
]);
