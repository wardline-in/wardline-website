import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () =>
    pageHead({
      title: "Privacy Policy — Wardline",
      description: "Placeholder for Wardline's privacy policy, to be published.",
      path: "/privacy",
    }),
});

function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lead="How Wardline handles information from visitors to this website."
      documentName="privacy policy"
      topics={[
        "What information this website collects",
        "How that information is used",
        "How information is stored and protected",
        "Your choices and how to contact Wardline about your information",
      ]}
    />
  );
}
