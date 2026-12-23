import { hms, modules } from "@/content/site";

import { SITE_URL, absoluteUrl } from "./page-head";

/**
 * Wardline HMS as a schema.org product. Only what the site itself states: add a price or rating
 * when a real one is published, never a placeholder.
 */
export const hmsJsonLd = {
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#hms`,
  name: hms.name,
  description: hms.description,
  url: absoluteUrl("/platform"),
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Hospital management system",
  operatingSystem: "Web",
  featureList: modules.map((module) => module.title),
  publisher: { "@id": `${SITE_URL}/#organization` },
};
