#!/usr/bin/env node
/**
 * SEO audit for the built site. Run after `astro build`:
 *
 *   npm run seo:audit                         # checks dist/
 *   npm run seo:audit -- --base http://localhost:4321
 *                                             # also checks live HTTP status codes
 *                                             # against a running preview/dev server
 *
 * No dependencies: it reads the generated HTML, sitemap and robots.txt and
 * fails (exit 1) on anything that would hurt indexing or the entity graph.
 * Warnings are printed but do not fail the run.
 */
import { readFile, readdir, access } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const args = process.argv.slice(2);
const baseArg = args.includes("--base") ? args[args.indexOf("--base") + 1] : undefined;

const errors = [];
const warnings = [];
const fail = (page, message) => errors.push(`${page}: ${message}`);
const warn = (page, message) => warnings.push(`${page}: ${message}`);

// ---------------------------------------------------------------- config ----
const businessSource = await readFile(join(root, "src/data/business.ts"), "utf8");
const configSource = await readFile(join(root, "astro.config.mjs"), "utf8");
const origin = businessSource.match(/origin:\s*"([^"]+)"/)?.[1];
const siteInConfig = configSource.match(/site:\s*'([^']+)'/)?.[1];
const listing = businessSource.match(/export const tripadvisor = {[^}]*?url:\s*"([^"]+)"/s)?.[1];
const brand = { en: "Iraq Journey", ar: "رحلة العراق" };

if (!origin) fail("config", "could not read `origin` from src/data/business.ts");
if (origin !== siteInConfig) fail("config", `business.origin (${origin}) differs from astro.config site (${siteInConfig})`);
if (!listing) fail("config", "could not read the Tripadvisor listing from src/data/business.ts");

// ----------------------------------------------------------------- pages ----
async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else if (entry.name.endsWith(".html")) out.push(path);
  }
  return out;
}

const decode = (value) =>
  value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

function tags(html, name) {
  const re = new RegExp(`<${name}\\b([^>]*)>`, "gi");
  return [...html.matchAll(re)].map((match) => {
    const attrs = {};
    for (const attr of match[1].matchAll(/([\w:.-]+)(?:="([^"]*)")?/g)) attrs[attr[1].toLowerCase()] = decode(attr[2] ?? "");
    return attrs;
  });
}

const toRoute = (file) => {
  const rel = relative(dist, file).split(sep).join("/");
  if (rel === "index.html") return "/";
  if (rel.endsWith("/index.html")) return `/${rel.slice(0, -"/index.html".length)}`;
  return `/${rel.replace(/\.html$/, "")}`;
};

const files = (await walk(dist)).filter((file) => !/google[0-9a-f]+\.html$/.test(file));
const pages = new Map();
for (const file of files) {
  const html = await readFile(file, "utf8");
  const route = toRoute(file);
  const meta = Object.fromEntries(
    tags(html, "meta").map((m) => [m.name || m.property, m.content]).filter(([key]) => key),
  );
  const links = tags(html, "link");
  pages.set(route, {
    route,
    html,
    title: decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? ""),
    meta,
    lang: tags(html, "html")[0]?.lang,
    dir: tags(html, "html")[0]?.dir,
    canonical: links.find((l) => l.rel === "canonical")?.href,
    alternates: links.filter((l) => l.rel === "alternate" && l.hreflang).map((l) => ({ lang: l.hreflang, href: l.href })),
    anchors: tags(html, "a").map((a) => a.href).filter(Boolean),
    ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])),
    h1: (html.match(/<h1\b/g) ?? []).length,
    jsonLd: [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]),
    text: html
      .replace(/<script[\s\S]*?<\/script>/g, "")
      .replace(/<style[\s\S]*?<\/style>/g, "")
      .match(/<main[\s\S]*<\/main>/)?.[0]
      ?.replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim() ?? "",
  });
}

const routeOf = (href) => {
  try {
    const url = new URL(href, origin);
    if (url.origin !== origin) return undefined;
    return { path: url.pathname.replace(/(.)\/$/, "$1") || "/", hash: decodeURIComponent(url.hash.slice(1)) };
  } catch {
    return undefined;
  }
};

const isNoindex = (page) => /noindex/i.test(page.meta.robots ?? "");
const indexable = [...pages.values()].filter((page) => !isNoindex(page));

// ------------------------------------------------------- per-page checks ----
const titles = new Map();
const descriptions = new Map();
let organizationNode;
let websiteNode;

for (const page of pages.values()) {
  const id = page.route;
  const isAr = id === "/ar" || id.startsWith("/ar/");

  if (/localhost|127\.0\.0\.1/.test(page.html)) fail(id, "references localhost");
  if (page.route === "/404") {
    if (!isNoindex(page)) fail(id, "404 page must be noindex");
    continue;
  }
  if (isNoindex(page)) fail(id, "unexpected noindex on a public page");

  // Title and description.
  if (!page.title) fail(id, "missing <title>");
  if (!page.meta.description) fail(id, "missing meta description");
  for (const name of Object.values(brand)) {
    const count = page.title.split(name).length - 1;
    if (count > 1) fail(id, `brand "${name}" appears ${count} times in the title`);
  }
  if (!page.title.includes(isAr ? brand.ar : brand.en)) warn(id, "title does not name the brand");
  if (page.title.length > 70) warn(id, `title is ${page.title.length} characters (may be truncated in results)`);
  titles.set(page.title, [...(titles.get(page.title) ?? []), id]);
  descriptions.set(page.meta.description, [...(descriptions.get(page.meta.description) ?? []), id]);

  // Language and direction.
  if (page.lang !== (isAr ? "ar" : "en")) fail(id, `html lang is "${page.lang}"`);
  if (page.dir !== (isAr ? "rtl" : "ltr")) fail(id, `html dir is "${page.dir}"`);

  // Canonical: absolute, self-referencing, production origin, no trailing slash.
  const expected = `${origin}${id === "/" ? "/" : id}`;
  if (!page.canonical) fail(id, "missing canonical");
  else if (page.canonical !== expected) fail(id, `canonical ${page.canonical} should be ${expected}`);

  // hreflang: en, ar and x-default, all existing, all reciprocal.
  const byLang = Object.fromEntries(page.alternates.map((alt) => [alt.lang, alt.href]));
  for (const lang of ["en", "ar", "x-default"]) {
    if (!byLang[lang]) fail(id, `missing hreflang="${lang}"`);
    const target = byLang[lang] && routeOf(byLang[lang]);
    if (byLang[lang] && (!target || !pages.has(target.path))) fail(id, `hreflang="${lang}" points to a missing page: ${byLang[lang]}`);
  }
  if (byLang[isAr ? "ar" : "en"] !== page.canonical) fail(id, "hreflang for its own language is not its canonical");
  if (byLang["x-default"] !== byLang.en) fail(id, "x-default should be the English URL");
  const other = byLang[isAr ? "en" : "ar"] && pages.get(routeOf(byLang[isAr ? "en" : "ar"])?.path);
  if (other) {
    const back = other.alternates.find((alt) => alt.lang === (isAr ? "ar" : "en"))?.href;
    if (back !== page.canonical) fail(id, `hreflang not reciprocal with ${other.route}`);
  }

  // Open Graph / Twitter.
  for (const key of ["og:title", "og:description", "og:url", "og:image", "og:image:alt", "og:locale", "og:site_name", "twitter:card", "twitter:image"]) {
    if (!page.meta[key]) fail(id, `missing ${key}`);
  }
  if (page.meta["og:url"] && page.meta["og:url"] !== page.canonical) fail(id, "og:url differs from canonical");
  for (const key of ["og:image", "twitter:image"]) {
    const value = page.meta[key];
    if (value && !value.startsWith(`${origin}/`)) fail(id, `${key} is not an absolute production URL: ${value}`);
    const target = value && routeOf(value);
    if (target) {
      try {
        await access(join(dist, decodeURIComponent(target.path)));
      } catch {
        fail(id, `${key} file not found in build: ${target.path}`);
      }
    }
  }

  // Headings and content.
  if (page.h1 !== 1) fail(id, `${page.h1} <h1> elements (expected exactly 1)`);
  if (page.text.length < 300) fail(id, `only ${page.text.length} characters of rendered text in <main>`);

  // Structured data.
  if (page.jsonLd.length === 0) fail(id, "no JSON-LD");
  for (const raw of page.jsonLd) {
    let data;
    try {
      data = JSON.parse(raw);
    } catch (error) {
      fail(id, `JSON-LD does not parse: ${error.message}`);
      continue;
    }
    const graph = data["@graph"] ?? [data];
    const types = JSON.stringify(data);
    if (/"@type":"(AggregateRating|Review)"/.test(types)) fail(id, "self-serving review markup (Review/AggregateRating) found");
    const org = graph.find((node) => node["@id"] === `${origin}/#organization`);
    const site = graph.find((node) => node["@id"] === `${origin}/#website`);
    if (!org) fail(id, "organization node missing");
    if (!site) fail(id, "website node missing");
    const webpage = graph.find((node) => String(node["@id"]).endsWith("#webpage"));
    if (webpage && webpage.isPartOf?.["@id"] !== `${origin}/#website`) fail(id, "WebPage is not isPartOf the WebSite");
    if (webpage && webpage.url !== page.canonical) fail(id, "WebPage url differs from canonical");
    if (org) {
      const serialised = JSON.stringify(org);
      organizationNode ??= serialised;
      if (serialised !== organizationNode) fail(id, "organization node differs from other pages");
      if (!org.sameAs?.includes(listing)) fail(id, "organization sameAs lacks the Tripadvisor listing");
    }
    if (site) {
      const serialised = JSON.stringify(site);
      websiteNode ??= serialised;
      if (serialised !== websiteNode) fail(id, "website node differs from other pages");
      if (site.publisher?.["@id"] !== `${origin}/#organization`) fail(id, "WebSite publisher is not the organization");
    }
  }

  // Tripadvisor: only the official listing, linked on every page (footer).
  for (const href of page.anchors.filter((href) => href.includes("tripadvisor."))) {
    if (href !== listing) fail(id, `unknown Tripadvisor URL: ${href}`);
  }
  if (!page.anchors.includes(listing)) fail(id, "no link to the Tripadvisor listing");

  // Internal links resolve, fragments included.
  for (const href of page.anchors) {
    if (/^(mailto|tel|https?:\/\/wa\.me|javascript):/.test(href) || href.startsWith("https://wa.me/")) continue;
    if (href.startsWith("#")) {
      if (href.length > 1 && !page.ids.has(decodeURIComponent(href.slice(1)))) fail(id, `in-page link to missing id ${href}`);
      continue;
    }
    const target = routeOf(href);
    if (!target) continue; // external
    if (href.startsWith(origin)) warn(id, `absolute link to own origin (prefer relative): ${href}`);
    if (/\/$/.test(new URL(href, origin).pathname) && new URL(href, origin).pathname !== "/") fail(id, `link with trailing slash: ${href}`);
    const targetPage = pages.get(target.path);
    if (!targetPage) {
      try {
        await access(join(dist, target.path));
      } catch {
        fail(id, `broken internal link: ${href}`);
      }
      continue;
    }
    if (target.hash && !targetPage.ids.has(target.hash)) fail(id, `link to missing fragment: ${href}`);
  }
}

for (const [title, routes] of titles) if (routes.length > 1) fail(routes.join(", "), `duplicate title "${title}"`);
for (const [description, routes] of descriptions) {
  if (routes.length > 1) fail(routes.join(", "), `duplicate description "${description.slice(0, 60)}…"`);
}

// ------------------------------------------------------ sitemap & robots ----
const read = async (name) => {
  try {
    return await readFile(join(dist, name), "utf8");
  } catch {
    fail(name, "missing from build");
    return "";
  }
};
const sitemapIndex = await read("sitemap.xml");
const sitemapIndexOriginal = await read("sitemap-index.xml");
if (sitemapIndex !== sitemapIndexOriginal) fail("sitemap.xml", "differs from sitemap-index.xml");
const childSitemaps = [...sitemapIndex.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (childSitemaps.length === 0) fail("sitemap.xml", "lists no sitemaps");
const sitemapUrls = [];
for (const child of childSitemaps) {
  if (!child.startsWith(`${origin}/`)) fail("sitemap.xml", `child sitemap not on the production origin: ${child}`);
  const xml = await read(new URL(child).pathname.slice(1));
  sitemapUrls.push(...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  for (const alt of xml.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)) {
    if (!pages.has(routeOf(alt[2])?.path)) fail(child, `alternate ${alt[1]} points to a missing page: ${alt[2]}`);
  }
}
const sitemapSet = new Set(sitemapUrls);
if (sitemapSet.size !== sitemapUrls.length) fail("sitemap", "contains duplicate URLs");
for (const url of sitemapUrls) {
  const target = routeOf(url);
  const page = target && pages.get(target.path);
  if (!page) fail("sitemap", `URL with no page: ${url}`);
  else if (isNoindex(page)) fail("sitemap", `noindex page listed: ${url}`);
  else if (page.canonical !== url) fail("sitemap", `URL is not the canonical form: ${url}`);
  if (url.includes("?")) fail("sitemap", `URL with a query string: ${url}`);
}
for (const page of indexable) if (page.canonical && !sitemapSet.has(page.canonical)) fail(page.route, "indexable page missing from the sitemap");

const robots = await read("robots.txt");
if (!robots.includes(`Sitemap: ${origin}/sitemap.xml`)) fail("robots.txt", "does not reference /sitemap.xml");
if (/^User-agent:\s*\*\s*\n(?:[^\n]*\n)*?Disallow:\s*\/\s*$/im.test(robots)) fail("robots.txt", "blocks the whole site for all crawlers");

// Orphans: every indexable page is linked from at least one other page.
const linkedTo = new Set();
for (const page of pages.values()) for (const href of page.anchors) {
  const target = routeOf(href);
  if (target && target.path !== page.route) linkedTo.add(target.path);
}
for (const page of indexable) if (!linkedTo.has(page.route)) fail(page.route, "orphan: no other page links here");

// ------------------------------------------------------------ live checks ----
if (baseArg) {
  const base = baseArg.replace(/\/$/, "");
  const status = async (path) => (await fetch(`${base}${path}`, { redirect: "manual" })).status;
  const missing = await status("/this-page-does-not-exist-seo-audit");
  if (missing !== 404) fail("live", `unknown route returned ${missing}, expected 404`);
  for (const url of sitemapUrls) {
    const path = new URL(url).pathname;
    const code = await status(path);
    if (code !== 200) fail("live", `${path} returned ${code}`);
  }
  for (const path of ["/sitemap.xml", "/robots.txt"]) {
    const code = await status(path);
    if (code !== 200) fail("live", `${path} returned ${code}`);
  }
}

// ---------------------------------------------------------------- report ----
const summary = `${pages.size} pages (${indexable.length} indexable), ${sitemapUrls.length} sitemap URLs${baseArg ? `, live checks against ${baseArg}` : ""}`;
for (const warning of warnings) console.warn(`warn  ${warning}`);
for (const error of errors) console.error(`FAIL  ${error}`);
console.log(`\nSEO audit: ${summary}\n${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
