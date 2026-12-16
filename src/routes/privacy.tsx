import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { privacyPolicy } from "@/content/legal";
import { pageHead } from "@/lib/page-head";

// Draft: kept out of search results and the sitemap until the policy is approved.
export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: false },
  component: PrivacyPage,
  head: () =>
    pageHead({
      title: "Privacy Policy (draft) — Wardline",
      description:
        "Draft of Wardline's privacy policy: what this website collects through its demo request form and how that information is handled.",
      path: "/privacy",
      noindex: true,
    }),
});

function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lead="How Wardline handles information from visitors to this website."
      document={privacyPolicy}
    />
  );
}
