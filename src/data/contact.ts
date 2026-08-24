/**
 * Direct contact channels.
 *
 * Locale-neutral on purpose: the number is the same in both languages, only the
 * copy around it is translated (see `common.whatsapp` in the i18n content).
 */

/** Iraqi mobile 0770 897 5788 in the two forms the site needs. */
export const whatsapp = {
  /** Shown to visitors, in the local form they would dial. */
  display: "0770 897 5788",
  /** E.164 digits without the leading `+` — the only form `wa.me` accepts. */
  digits: "9647708975788",
} as const;

/**
 * Deep link that opens the chat directly, in the app when it is installed and
 * in WhatsApp Web otherwise. `message` prefills the composer; WhatsApp leaves
 * it unsent, so the visitor still chooses to send it.
 */
export function whatsappLink(message?: string): string {
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${whatsapp.digits}${query}`;
}
