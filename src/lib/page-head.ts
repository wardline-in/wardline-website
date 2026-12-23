import { breadcrumbList, jsonLdScript, type JsonLdNode, type WebPageNode } from "./json-ld";

/** Canonical public origin. Canonical links, sharing URLs, the sitemap and JSON-LD all use it. */
export const SITE_URL = "https://wardline.in";
export const SITE_NAME = "Wardline";

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;

type PageHeadOptions = {
  title: string;
  description: string;
  /** Route path, starting with "/". */
  path: string;
  /** When the content last changed, from src/content/last-updated.ts. */
  updated?: string;
  /** Share image under /public, 1200x630. Omitted on pages that are not meant to be shared. */
  image?: string;
  /** schema.org type of the page. */
  type?: WebPageNode["@type"];
  /** Keeps unfinished pages (legal drafts) out of search results. */
  noindex?: boolean;
  /** Short page name for the "Home > page" breadcrumb data. Omitted on the home page. */
  breadcrumb?: string;
  /** Extra schema.org nodes for what the page describes, such as a product. */
  jsonLd?: JsonLdNode[];
};

/** Head metadata shared by the marketing pages: title, description, sharing tags, canonical, JSON-LD. */
export function pageHead({
  title,
  description,
  path,
  updated,
  image,
  type = "WebPage",
  noindex = false,
  breadcrumb,
  jsonLd = [],
}: PageHeadOptions) {
  const url = absoluteUrl(path);
  const imageUrl = image ? absoluteUrl(image) : undefined;
  const page: WebPageNode = {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    ...(updated ? { dateModified: updated } : {}),
    ...(breadcrumb ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
  };
  const breadcrumbs = breadcrumb
    ? [
        breadcrumbList(`${url}#breadcrumb`, [
          { name: "Home", url: absoluteUrl("/") },
          { name: breadcrumb, url },
        ]),
      ]
    : [];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: imageUrl ? "summary_large_image" : "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(imageUrl
        ? [
            { property: "og:image", content: imageUrl },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { property: "og:image:alt", content: title },
            { name: "twitter:image", content: imageUrl },
          ]
        : []),
      ...(noindex ? [{ name: "robots", content: "noindex, follow" }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: jsonLdScript([page, ...breadcrumbs, ...jsonLd]),
      },
    ],
  };
}
