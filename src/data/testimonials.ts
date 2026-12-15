/**
 * Guest reviews of the travel desk's guiding, transcribed from Tripadvisor
 * review screenshots supplied by the client (WhatsApp, 24 August 2026).
 *
 * These are quotations, not site copy: they stay in the reviewer's own words
 * and language in both locales, and nothing here may be paraphrased or
 * "improved". `quote` is a verbatim excerpt of the review (elisions marked
 * with an ellipsis); `title` is the reviewer's own headline where they wrote
 * one. Dates are shown as Tripadvisor showed them — month and year where the
 * screenshot carried a full date, bare year where it only said "n weeks ago".
 *
 * All nine are five-bubble reviews; a `rating` field can join the shape the
 * day a non-five-star review is added.
 */

import { tripadvisor } from "./business";

/**
 * The Tripadvisor listing these reviews were left on: Ibrahim's own
 * (see `tripadvisor` in data/business.ts). Links that say "see all
 * reviews" go here; it is also the site's one official Tripadvisor listing.
 */
export const tripadvisorProfile = tripadvisor.url;

export interface Testimonial {
  author: string;
  /** Home town / country line under the name, when Tripadvisor showed one. */
  origin?: string;
  /** Display date, already formatted; see note above. */
  date: string;
  /** The reviewer's own review headline, when they wrote one. */
  title?: string;
  /** Verbatim excerpt from the review body. */
  quote: string;
  /**
   * A shorter pull-quote for large type, cut from `quote` with elisions marked.
   * Never reworded.
   */
  highlight?: string;
}

export const testimonials: Testimonial[] = [
  {
    author: "Ben S",
    origin: "Half Moon Bay, CA",
    date: "January 2026",
    title: "4 Weeks in Iraq with Ibrahim",
    highlight: "Ibrahim managed to get us into every site without issue… a trip that far exceeded my expectations…",
    quote:
      "Ibrahim managed to get us into every site without issue and we even managed to organise a Remembrance Day event in Basra War Cemetery… Not your average tour of Iraq but Ibrahim embraced this crazy mission and we managed to pull off a trip that far exceeded my expectations and achieved everything I had hoped for.",
  },
  {
    author: "Sol Kolibrí",
    date: "January 2026",
    title: "An Exceptional Guide and a Truly Trustworthy Experience in IRAQ",
    highlight:
      "Traveling alone as a woman with my backpack, I felt completely safe, supported, and comfortable with you at all times.",
    quote:
      "Traveling alone as a woman with my backpack, I felt completely safe, supported, and comfortable with you at all times… I highly recommend you to anyone visiting IRAQ, especially solo travelers who want to feel safe, respected, and well guided.",
  },
  {
    author: "LLLondon Nomad",
    origin: "London, UK",
    date: "January 2026",
    title: "Recommended",
    quote:
      "Ibrahim picked me from my hotel in Baghdad and we became friends immediately. He knew of my birthday and surprised me to celebrate it at the gates of Babylon with a delicious cake. I will be forever indebted.",
  },
  {
    author: "mattfrancis888",
    date: "January 2026",
    title: "Coolest and best tour guide in the world",
    quote:
      "Ibrahim took me to these amazing local spots I never would've found on my own… It felt less like a formal tour and more like exploring with someone who's just excited to share their country with you.",
  },
  {
    author: "Lisa T",
    date: "February 2026",
    title: "Great guide in Iraq",
    quote:
      "Can't say enough good things about Ibrahim, truly had my well-being as a priority. Took me to all the places I asked for and even more… Would definitely recommend him.",
  },
  {
    author: "Иван K",
    date: "2026",
    title: "Zhiguli in Baghdad",
    quote:
      "He didn't just show the city; he helped to feel the real Baghdad: its atmosphere, people, culture and soul… If you want to see Baghdad not as a tourist, but as a visitor who is really welcome here, I recommend it with all my heart.",
  },
  {
    author: "Navigate58556182639",
    origin: "Breda, The Netherlands",
    date: "2026",
    title: "More Than a Guide, A Friend for Life",
    quote:
      "Every street, every neighborhood, every landmark came with a story. His knowledge of Baghdad is simply incredible, and his passion for his country is contagious.",
  },
  {
    author: "Danique V",
    date: "2026",
    quote:
      "Ibrahim knew how to tell fascinating stories about everything and let us experience the city in a way we could never have experienced ourselves… We can warmly recommend him to anyone who wants to discover Baghdad and its surroundings in a personal and authentic way.",
  },
  {
    author: "OnAir62993472845",
    date: "2026",
    quote:
      "He is incredibly kind, funny, friendly, and welcoming… He genuinely goes out of his way to make sure you have a great time and get to experience Baghdad properly. If you're visiting Baghdad, I'd definitely recommend having Ibrahim as your guide!",
  },
];

/**
 * The pull-quote the reviews page opens on: a verbatim run cut from Ben S's
 * review (the first entry). Checked against the full quote at build time so it
 * can never drift from what he wrote.
 */
export const featuredReview = {
  testimonial: testimonials[0],
  text: "Not your average tour of Iraq but Ibrahim embraced this crazy mission and we managed to pull off a trip that far exceeded my expectations",
};

// Every pull-quote must be cut from the review it belongs to: each run between
// elisions has to appear, word for word, in the full quote.
const isExcerptOf = (excerpt: string, quote: string) =>
  excerpt
    .split("…")
    // A pull-quote may close on a full stop where the sentence ends.
    .map((run) => run.trim().replace(/\.$/, ""))
    .filter(Boolean)
    .every((run) => quote.includes(run));

for (const item of testimonials) {
  if (item.highlight && !isExcerptOf(item.highlight, item.quote)) {
    throw new Error(`Testimonial highlight for ${item.author} is not a verbatim excerpt of the quote`);
  }
}
if (!featuredReview.testimonial || !isExcerptOf(featuredReview.text, featuredReview.testimonial.quote)) {
  throw new Error("featuredReview.text must be a verbatim excerpt of the testimonial's quote");
}
