import { SITE_URL } from "./page-head";

/**
 * Proves to IndexNow that we own the site: the same value is served at /<key>.txt (public/).
 * Public by design, not a secret. To rotate it, change this and rename that file.
 */
export const INDEXNOW_KEY = "8d13aa8f0ea301238a8a92e8a7d302bf";

/** Bing's shared endpoint; it passes submissions on to the other participating search engines. */
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

/** Page URL to its sitemap `lastmod`. */
export type PageDates = Record<string, string>;

/** Reads our own sitemap (src/lib/sitemap.ts), whose URLs never need unescaping. */
export function readSitemap(xml: string): PageDates {
  const pages: PageDates = {};
  for (const [, loc, lastmod] of xml.matchAll(
    /<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?<\/url>/g,
  )) {
    if (loc) pages[loc] = lastmod ?? "";
  }
  return pages;
}

/** URLs that are new, changed or removed since the last submission. */
export function changedUrls(previous: PageDates, current: PageDates): string[] {
  const urls = new Set([...Object.keys(previous), ...Object.keys(current)]);
  return [...urls].filter((url) => previous[url] !== current[url]).sort();
}

export const indexNowPayload = (urlList: string[]) => ({
  host: new URL(SITE_URL).host,
  key: INDEXNOW_KEY,
  keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
  urlList,
});
