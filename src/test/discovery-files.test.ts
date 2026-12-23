import { existsSync, readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { INDEXNOW_KEY, changedUrls, indexNowPayload, readSitemap } from "@/lib/indexnow";
import { llmsTxt } from "@/lib/llms-txt";
import { sitemapXML } from "@/lib/sitemap";

describe("IndexNow", () => {
  it("has a key file that matches the key", () => {
    expect(readFileSync(`public/${INDEXNOW_KEY}.txt`, "utf8")).toBe(INDEXNOW_KEY);
  });

  it("reads the sitemap this site generates", () => {
    const xml = sitemapXML("https://wardline.in", [
      { path: "/", lastmod: "2026-12-23" },
      { path: "/about" },
    ]);
    expect(readSitemap(xml)).toEqual({
      "https://wardline.in/": "2026-12-23",
      "https://wardline.in/about": "",
    });
  });

  it("submits only pages that are new, changed or removed", () => {
    const before = { same: "2026-01-01", edited: "2026-01-01", removed: "2026-01-01" };
    const after = { same: "2026-01-01", edited: "2026-02-01", added: "2026-02-01" };
    expect(changedUrls(before, after)).toEqual(["added", "edited", "removed"]);
    expect(changedUrls(after, after)).toEqual([]);
  });

  it("points the search engine at the key file on the canonical host", () => {
    expect(indexNowPayload(["https://wardline.in/"])).toEqual({
      host: "wardline.in",
      key: INDEXNOW_KEY,
      keyLocation: `https://wardline.in/${INDEXNOW_KEY}.txt`,
      urlList: ["https://wardline.in/"],
    });
  });
});

describe("robots.txt", () => {
  const robots = readFileSync("public/robots.txt", "utf8");

  it("blocks nothing and names the sitemap", () => {
    expect(robots).not.toMatch(/^Disallow:/m);
    expect(robots).toMatch(/^Sitemap: https:\/\/wardline\.in\/sitemap\.xml$/m);
  });
});

describe("llms.txt", () => {
  it("links only to canonical pages that exist, and not to drafts", () => {
    const text = llmsTxt();
    expect(text.startsWith("# Wardline\n\n> ")).toBe(true);
    const paths = [...text.matchAll(/\(https:\/\/wardline\.in([^)#]*)/g)].map((m) => m[1]!);
    expect(paths.length).toBeGreaterThan(8);
    for (const path of new Set(paths)) {
      expect(existsSync(`src/routes${path}.tsx`), path).toBe(true);
    }
    expect(paths).not.toContain("/terms");
  });
});
