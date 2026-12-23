import { privacyPolicy } from "./legal";

/**
 * When each page's content last changed (YYYY-MM-DD). Feeds the sitemap, the visible "Last updated"
 * line and the page's structured data. Change a date only when that page's content changes:
 * search engines stop trusting dates that move on every deploy.
 */
export const lastUpdated = {
  home: "2026-12-23",
  platform: "2026-12-23",
  solutions: "2026-12-23",
  about: "2026-12-23",
  contact: "2026-12-23",
  demo: "2026-12-23",
  privacy: privacyPolicy.lastEdited,
};
