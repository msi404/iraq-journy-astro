// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // The production origin. Canonical links, hreflang pairs, Open Graph images,
  // JSON-LD and the sitemap are all built against it, so it must match the
  // address Google indexes exactly (www, https). robots.txt and llms.txt in
  // public/ repeat it by hand.
  site: 'https://www.iraq-journey.site',

  // Internal links never end in a slash (see localizePath), so neither do the
  // canonical URLs or the sitemap. vercel.json redirects the slashed variants.
  trailingSlash: 'never',

  // English keeps the bare paths (/, /destinations, /heritage); Arabic is served
  // from /ar/. See src/i18n/config.ts for the matching path helper.
  i18n: {
    locales: ['en', 'ar'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [
    sitemap({
      // Emits <xhtml:link hreflang> pairs for every English/Arabic page.
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', ar: 'ar' },
      },
      filter: (page) => !/\/404\/?$/.test(page),
    }),
  ],
});
