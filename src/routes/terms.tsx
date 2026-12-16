import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () =>
    pageHead({
      title: "Terms of Service — Wardline",
      description: "Placeholder for Wardline's terms of service, to be published.",
      path: "/terms",
    }),
});

function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      lead="The terms that will apply to using this website."
      documentName="terms of service"
      topics={[
        "Using this website",
        "Intellectual property",
        "Limitations and disclaimers",
        "Changes to these terms and how to contact Wardline",
      ]}
    />
  );
}
