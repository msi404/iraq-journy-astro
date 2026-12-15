/**
 * Conversion events, sent only when analytics is configured (this module is
 * imported by `Analytics.astro` and nowhere else).
 *
 * Privacy rules, deliberately strict:
 * - never send an href, form value or message text. A `wa.me` link carries the
 *   visitor's name and notes in `?text=`, so links are described by kind only;
 * - parameters are fixed, locale-neutral keys (a trip id, a destination slug,
 *   which Tripadvisor listing), never free text.
 *
 * One delegated listener, one event per interaction: an element's own
 * `data-track` wins over the generic link rules, so a trip's WhatsApp button
 * counts as a tour inquiry, not also as a WhatsApp click.
 */

type Params = Record<string, string>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function send(event: string, params: Params = {}): void {
  const payload = { ...params, page_language: document.documentElement.lang };
  if (typeof window.gtag === "function") window.gtag("event", event, payload);
  else window.dataLayer?.push({ event, ...payload });
}

/** Where on the page the click happened: the nearest landmark or section id. */
const placeOf = (element: Element): string =>
  element.closest("header") ? "header" : element.closest("footer") ? "footer" : (element.closest("section[id]")?.id ?? "main");

function linkEvent(link: HTMLAnchorElement): [string, Params] | undefined {
  const href = link.getAttribute("href") ?? "";
  const place = { link_location: placeOf(link) };
  if (href.startsWith("https://wa.me/")) return ["whatsapp_click", place];
  if (href.startsWith("tel:")) return ["phone_click", place];
  if (href.startsWith("mailto:")) return ["email_click", place];
  if (href.includes("tripadvisor.com")) {
    // The listing id says which profile, without sending the URL itself.
    const listing = href.includes("-d34112605-") ? "guide" : "other";
    return ["tripadvisor_click", { ...place, listing }];
  }
  return undefined;
}

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  const tagged = target.closest<HTMLElement>("[data-track]");
  if (tagged?.dataset.track) {
    const params: Params = {};
    if (tagged.dataset.trackTrip) params.trip_id = tagged.dataset.trackTrip;
    if (tagged.dataset.trackDestination) params.destination = tagged.dataset.trackDestination;
    send(tagged.dataset.track, params);
    return;
  }

  const link = target.closest<HTMLAnchorElement>("a[href]");
  const described = link && linkEvent(link);
  if (described) send(...described);
});

// Form submissions. Both forms open WhatsApp rather than posting anywhere, so
// "submitted" means the visitor sent their request to the chat, not that a
// booking exists.
document.addEventListener("submit", (event) => {
  const form = event.target instanceof HTMLFormElement ? event.target : null;
  if (form?.matches("[data-book-form]")) send("booking_form_submit", { method: "whatsapp" });
  else if (form?.matches("[data-contact-form]")) send("contact_form_submit", { method: "whatsapp" });
});

// Destination chosen on the booking form: the option's locale-neutral value.
document.addEventListener("change", (event) => {
  const select = event.target instanceof HTMLSelectElement ? event.target : null;
  if (select?.id === "book-destination") send("destination_select", { destination: select.value });
});

export {};
