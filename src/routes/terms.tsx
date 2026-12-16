import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { termsOfService } from "@/content/legal";
import { pageHead } from "@/lib/page-head";

// Draft: kept out of search results and the sitemap until the terms are approved.
export const Route = createFileRoute("/terms")({
  staticData: { sitemap: false },
  component: TermsPage,
  head: () =>
    pageHead({
      title: "Terms of Service (draft) — Wardline",
      description:
        "Draft of the terms that apply to using the Wardline website, including its demo request form and product previews.",
      path: "/terms",
      noindex: true,
    }),
});

function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      lead="The terms that apply to using this website."
      document={termsOfService}
    />
  );
}
