import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { pageHead } from "@/lib/page-head";
import { hmsJsonLd } from "@/lib/structured-data";
import { sitemapStaticPaths } from "@/lib/sitemap";
import { routeTree } from "@/routeTree.gen";

type Node = Record<string, unknown>;
const graph = (head: ReturnType<typeof pageHead>): Node[] =>
  JSON.parse(head.scripts[0]!.children)["@graph"];

const base = { title: "T", description: "D", path: "/platform" };

describe("pageHead structured data", () => {
  it("describes only the page by default", () => {
    expect(graph(pageHead(base)).map((node) => node["@type"])).toEqual(["WebPage"]);
  });

  it("adds a breadcrumb ending at the page's canonical URL", () => {
    const list = graph(pageHead({ ...base, breadcrumb: "Platform" })).find(
      (node) => node["@type"] === "BreadcrumbList",
    );
    expect(list?.["itemListElement"]).toEqual([
      { "@type": "ListItem", position: 1, name: "Home", item: "https://wardline.in/" },
      { "@type": "ListItem", position: 2, name: "Platform", item: "https://wardline.in/platform" },
    ]);
  });

  it("adds the product without a price or rating nobody has published", () => {
    const product = graph(pageHead({ ...base, jsonLd: [hmsJsonLd] })).at(-1);
    expect(product?.["name"]).toBe("Wardline HMS");
    expect(product).not.toHaveProperty("offers");
    expect(product).not.toHaveProperty("aggregateRating");
  });
});

describe("search titles and descriptions", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  const pages = sitemapStaticPaths(router).map((path) => {
    const route = Object.values(router.routesByPath).find((r) => r.fullPath === path)!;
    const head = route.options.head as unknown as () => ReturnType<typeof pageHead>;
    const meta = head().meta as { title?: string; name?: string; content?: string }[];
    return {
      path,
      title: meta.find((m) => m.title)?.title ?? "",
      description: meta.find((m) => m.name === "description")?.content ?? "",
    };
  });

  it("are unique and short enough to show in full on every indexed page", () => {
    expect(pages.length).toBeGreaterThan(5);
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    for (const { path, title, description } of pages) {
      expect(title.length, `${path} title`).toBeLessThanOrEqual(60);
      expect(description.length, `${path} description`).toBeLessThanOrEqual(160);
    }
  });
});
