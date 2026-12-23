/**
 * Tells IndexNow (Bing and its partners) which pages changed. .github/workflows/indexnow.yml runs
 * it after each production deploy. Without --submit it only prints what it would send.
 *
 *   bun scripts/indexnow.ts [--submit] [--state <file>]
 *
 * The state file holds the page dates last submitted. Without one, every page counts as changed.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";

import {
  INDEXNOW_ENDPOINT,
  INDEXNOW_KEY,
  changedUrls,
  indexNowPayload,
  readSitemap,
  type PageDates,
} from "../src/lib/indexnow";
import { SITE_URL } from "../src/lib/page-head";

const { values: options } = parseArgs({
  options: { submit: { type: "boolean", default: false }, state: { type: "string" } },
});

async function fetchText(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.text();
}

const current = readSitemap(await fetchText(`${SITE_URL}/sitemap.xml`));
if (Object.keys(current).length === 0) throw new Error("The live sitemap lists no pages");

const previous: PageDates =
  options.state && existsSync(options.state)
    ? (JSON.parse(readFileSync(options.state, "utf8")) as PageDates)
    : {};
const urls = changedUrls(previous, current);

if (urls.length === 0) {
  console.log("No page dates changed since the last submission.");
} else if (!options.submit) {
  console.log(`Dry run. Would submit ${urls.length} URLs:\n${urls.join("\n")}`);
} else {
  const liveKey = await fetchText(`${SITE_URL}/${INDEXNOW_KEY}.txt`);
  if (liveKey.trim() !== INDEXNOW_KEY) throw new Error("The live key file does not match the key");
  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify(indexNowPayload(urls)),
  });
  // 200 is received; 202 is received with the key check still pending.
  if (!response.ok) {
    throw new Error(`IndexNow answered ${response.status}: ${await response.text()}`);
  }
  console.log(`Submitted ${urls.length} URLs (${response.status}):\n${urls.join("\n")}`);
}

if (options.submit && options.state) writeFileSync(options.state, JSON.stringify(current));
