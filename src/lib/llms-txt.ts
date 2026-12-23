import { answers, company, contactDetails, hms, modules, socialLinks } from "@/content/site";

import { absoluteUrl } from "./page-head";

const link = (label: string, path: string, note: string) =>
  `- [${label}](${absoluteUrl(path)}): ${note}`;

/**
 * Markdown summary of the site for AI agents (llmstxt.org), built from the same copy as the pages.
 * List only published pages and available products: no drafts, plans or upcoming products.
 */
export const llmsTxt = () => `# ${company.name}

> ${company.description}

${answers.whatIsHms.lead}

## Product

${link(hms.name, "/platform", hms.description)}
${modules.map((m) => link(m.title, `/platform#${m.id}`, m.summary)).join("\n")}

## Pages

${link("Solutions", "/solutions", "How Wardline helps hospital administrators, doctors and clinicians, front desk teams, and finance and billing teams.")}
${link("Bed demo", "/demo", "A simulated hospital ward to try in the browser. No sign-up; the data is illustrative.")}
${link("About", "/about", "The company, its leadership and how it builds software.")}
${link("Privacy policy", "/privacy", "How this website handles visitor and demo request information.")}

## Contact

${link("Book a demo", "/contact", "Request a demo or ask about pricing. Pricing depends on each hospital's requirements.")}
- Email: ${contactDetails.email}
${socialLinks.map(({ label, href }) => `- [${label}](${href})`).join("\n")}
`;
