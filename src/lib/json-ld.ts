/**
 * Typed schema.org nodes and their builders. Wardline's own nodes are in structured-data.ts;
 * pageHead() adds the page and breadcrumb nodes. Mark up only what the page visibly says.
 */
type Ref = { "@id": string };

export type OrganizationNode = {
  "@type": "Organization";
  "@id": string;
  name: string;
  url: string;
  logo: string;
  description: string;
  email: string;
  areaServed: { "@type": "Country"; name: string };
  sameAs: string[];
};

export type WebSiteNode = {
  "@type": "WebSite";
  "@id": string;
  url: string;
  name: string;
  description: string;
  inLanguage: string;
  publisher: Ref;
};

export type WebPageNode = {
  "@type": "WebPage" | "AboutPage" | "ContactPage";
  "@id": string;
  url: string;
  name: string;
  description: string;
  inLanguage: string;
  isPartOf: Ref;
  about: Ref;
  dateModified?: string;
  breadcrumb?: Ref;
};

export type BreadcrumbListNode = {
  "@type": "BreadcrumbList";
  "@id": string;
  itemListElement: { "@type": "ListItem"; position: number; name: string; item: string }[];
};

/** No `offers` or `aggregateRating`: add them when a real price or rating is published. */
export type SoftwareApplicationNode = {
  "@type": "SoftwareApplication";
  "@id": string;
  name: string;
  description: string;
  url: string;
  applicationCategory: string;
  applicationSubCategory: string;
  operatingSystem: string;
  featureList: string[];
  publisher: Ref;
};

export type FaqPageNode = {
  "@type": "FAQPage";
  "@id": string;
  mainEntity: {
    "@type": "Question";
    name: string;
    acceptedAnswer: { "@type": "Answer"; text: string };
  }[];
};

export type ArticleNode = {
  "@type": "Article";
  "@id": string;
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified: string;
  author: { "@type": "Person"; name: string } | Ref;
  publisher: Ref;
  mainEntityOfPage: Ref;
};

export type JsonLdNode =
  | OrganizationNode
  | WebSiteNode
  | WebPageNode
  | BreadcrumbListNode
  | SoftwareApplicationNode
  | FaqPageNode
  | ArticleNode;

/** Body of an `application/ld+json` script. "<" is escaped so no text can close the script. */
export const jsonLdScript = (nodes: JsonLdNode[]) =>
  JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");

/** `items` run from the home page to the current page, with absolute URLs. */
export const breadcrumbList = (
  id: string,
  items: { name: string; url: string }[],
): BreadcrumbListNode => ({
  "@type": "BreadcrumbList",
  "@id": id,
  itemListElement: items.map(({ name, url }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: url,
  })),
});

export const faqPage = (
  id: string,
  faqs: { question: string; answer: string; points?: string[] }[],
): FaqPageNode => ({
  "@type": "FAQPage",
  "@id": id,
  mainEntity: faqs.map(({ question, answer, points = [] }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: [answer, ...points].join(" ") },
  })),
});
