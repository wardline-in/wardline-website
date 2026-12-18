import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { privacyPolicy } from "@/content/legal";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: true },
  component: PrivacyPage,
  head: () =>
    pageHead({
      title: "Privacy Policy — Wardline",
      description:
        "How Wardline handles information from visitors to this website and from its demo request form.",
      path: "/privacy",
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
