// @ts-check
import { defineConfig, envField } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';
import { copyFile } from 'node:fs/promises';

/**
 * Serve the sitemap index at the conventional /sitemap.xml as well. The
 * sitemap integration names its index sitemap-index.xml (already submitted in
 * Search Console, so it stays); this copies it after the build, so both URLs
 * return the same file with no redirect. lastmod is left out on purpose: the
 * pages carry no reliable per-page modification date, and a build timestamp
 * on every URL would be an invented one.
 *
 * @returns {import('astro').AstroIntegration}
 */
function sitemapAlias() {
  return {
    name: 'sitemap-alias',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        await copyFile(new URL('sitemap-index.xml', dir), new URL('sitemap.xml', dir));
        logger.info('sitemap.xml written (copy of sitemap-index.xml)');
      },
    },
  };
}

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

  // Search-engine verification and analytics IDs. All optional: unset, the
  // site renders no tag and loads no script (see .env.example and
  // docs/seo/SEO_MAINTENANCE.md). Public by nature, they end up in the HTML.
  env: {
    schema: {
      PUBLIC_GOOGLE_SITE_VERIFICATION: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_BING_SITE_VERIFICATION: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_GA4_MEASUREMENT_ID: envField.string({ context: 'client', access: 'public', optional: true, startsWith: 'G-' }),
      PUBLIC_GTM_CONTAINER_ID: envField.string({ context: 'client', access: 'public', optional: true, startsWith: 'GTM-' }),
    },
  },

  // Inline the one site stylesheet (about 12 KB compressed) instead of making
  // it a render-blocking request: the first paint no longer waits on a second
  // round trip, which is most of the lab LCP on a slow mobile connection.
  build: {
    inlineStylesheets: 'always',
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
    sitemapAlias(),
  ],
});
