import { createFileRoute } from "@tanstack/react-router";

import { FAQSection } from "@/components/home/FAQSection";
import { FeatureBentoGrid } from "@/components/home/FeatureBentoGrid";
import { HeroSection } from "@/components/home/HeroSection";
import { PositioningSection } from "@/components/home/PositioningSection";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { SecuritySection } from "@/components/home/SecuritySection";
import { SolutionsGrid } from "@/components/home/SolutionsGrid";
import { WorkflowVisualization } from "@/components/home/WorkflowVisualization";
import { FinalCTA } from "@/components/site/FinalCTA";
import { lastUpdated } from "@/content/last-updated";
import { pageHead } from "@/lib/page-head";
import { faqJsonLd, hmsJsonLd } from "@/lib/structured-data";

const title = "Wardline: Healthcare Software for Hospitals in India";
const description =
  "Wardline builds healthcare software for hospitals in India. Wardline HMS connects registration, appointments, clinical records, billing and reporting.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true, lastmod: lastUpdated.home },
  component: Index,
  head: () =>
    pageHead({
      title,
      description,
      path: "/",
      updated: lastUpdated.home,
      image: "/og/home.jpg",
      jsonLd: [hmsJsonLd, faqJsonLd],
    }),
});

function Index() {
  return (
    <>
      <HeroSection />
      <PositioningSection />
      <FeatureBentoGrid />
      <ProductShowcase />
      <WorkflowVisualization />
      <SolutionsGrid />
      <SecuritySection />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
