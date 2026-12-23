import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { pageHead } from "@/lib/page-head";
import { answers, faqs, solutions } from "@/content/site";
import { articleJsonLd, faqJsonLd, hmsJsonLd } from "@/lib/structured-data";
import { sitemapEntries } from "@/lib/sitemap";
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

describe("structured data builders", () => {
  it("answers every FAQ with the text shown on the page", () => {
    expect(faqJsonLd.mainEntity).toHaveLength(faqs.length);
    faqs.forEach(({ question, answer, points = [] }, i) => {
      const node = faqJsonLd.mainEntity[i]!;
      expect(node.name).toBe(question);
      for (const text of [answer, ...points]) expect(node.acceptedAnswer.text).toContain(text);
    });
  });

  it("credits an article to Wardline unless a person is named", () => {
    const article = {
      path: "/guides/x",
      headline: "H",
      description: "D",
      image: "/og/home.jpg",
      published: "2026-12-01",
      updated: "2026-12-02",
    };
    expect(articleJsonLd(article).author).toEqual({ "@id": "https://wardline.in/#organization" });
    expect(articleJsonLd({ ...article, author: "A" }).author).toEqual({
      "@type": "Person",
      name: "A",
    });
  });

  it("cannot be closed early by text containing a script tag", () => {
    const head = pageHead({ ...base, description: "</script><b>" });
    expect(head.scripts[0]!.children).not.toContain("</script>");
    expect(graph(head)[0]?.["description"]).toBe("</script><b>");
  });
});

describe("answer-first sections", () => {
  const sections = [
    ...Object.values(answers),
    ...solutions.map(({ heading, intro }) => ({ title: heading, lead: intro })),
  ];

  it.each(sections)("$title", ({ title, lead }) => {
    expect(title).toMatch(/\?$/);
    const words = lead.split(/\s+/).length;
    expect(words).toBeGreaterThanOrEqual(40);
    expect(words).toBeLessThanOrEqual(60);
    expect(lead, "names its subject, so it can be quoted alone").toContain("Wardline");
  });
});

describe("indexed pages", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  const pages = sitemapEntries(router).map(({ path, lastmod }) => {
    const route = Object.values(router.routesByPath).find((r) => r.fullPath === path)!;
    const head = route.options.head as unknown as () => ReturnType<typeof pageHead>;
    const meta = head().meta as { title?: string; name?: string; content?: string }[];
    return {
      path,
      lastmod,
      modified: graph(head())[0]?.["dateModified"],
      title: meta.find((m) => m.title)?.title ?? "",
      description: meta.find((m) => m.name === "description")?.content ?? "",
    };
  });

  it("have one valid, past revision date for the sitemap and structured data", () => {
    for (const { path, lastmod, modified } of pages) {
      expect(lastmod, `${path} lastmod`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Date.parse(lastmod!), `${path} lastmod`).toBeLessThanOrEqual(Date.now());
      expect(modified, `${path} dateModified`).toBe(lastmod);
    }
  });

  it("have unique titles and descriptions short enough to show in full", () => {
    expect(pages.length).toBeGreaterThan(5);
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    for (const { path, title, description } of pages) {
      expect(title.length, `${path} title`).toBeLessThanOrEqual(60);
      expect(description.length, `${path} description`).toBeLessThanOrEqual(160);
    }
  });
});
