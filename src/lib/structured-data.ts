import { company, contactDetails, faqs, hms, modules, socialLinks } from "@/content/site";

import {
  faqPage,
  type ArticleNode,
  type OrganizationNode,
  type SoftwareApplicationNode,
  type WebSiteNode,
} from "./json-ld";
import { SITE_NAME, SITE_URL, absoluteUrl } from "./page-head";

const organization = { "@id": `${SITE_URL}/#organization` };

// Only facts held in src/content/site.ts: no address, registration, ratings or other details that
// have not been confirmed.
export const organizationJsonLd: OrganizationNode = {
  "@type": "Organization",
  ...organization,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.png`,
  description: company.description,
  email: contactDetails.email,
  areaServed: { "@type": "Country", name: "India" },
  sameAs: socialLinks.map((link) => link.href),
};

export const webSiteJsonLd: WebSiteNode = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  description: company.description,
  inLanguage: "en",
  publisher: organization,
};

/** Wardline HMS as a product. Only what the site itself states. */
export const hmsJsonLd: SoftwareApplicationNode = {
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#hms`,
  name: hms.name,
  description: hms.description,
  url: absoluteUrl("/platform"),
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Hospital management system",
  operatingSystem: "Web",
  featureList: modules.map((module) => module.title),
  publisher: organization,
};

/** The home page FAQ, word for word. */
export const faqJsonLd = faqPage(`${SITE_URL}/#faq`, faqs);

/**
 * For the first guide or blog post: no page uses it yet. Leave `author` out when Wardline itself is
 * the author; name a person only with a visible byline.
 */
export function articleJsonLd(article: {
  path: string;
  headline: string;
  description: string;
  image: string;
  published: string;
  updated: string;
  author?: string;
}): ArticleNode {
  const url = absoluteUrl(article.path);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: article.headline,
    description: article.description,
    image: absoluteUrl(article.image),
    datePublished: article.published,
    dateModified: article.updated,
    author: article.author ? { "@type": "Person", name: article.author } : organization,
    publisher: organization,
    mainEntityOfPage: { "@id": `${url}#webpage` },
  };
}
