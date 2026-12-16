import { createFileRoute } from "@tanstack/react-router";

import { FeatureBentoGrid } from "@/components/home/FeatureBentoGrid";
import { HeroSection } from "@/components/home/HeroSection";
import { InteractiveDemo } from "@/components/home/InteractiveDemo";
import { PositioningSection } from "@/components/home/PositioningSection";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { SecuritySection } from "@/components/home/SecuritySection";
import { SolutionsGrid } from "@/components/home/SolutionsGrid";
import { WorkflowVisualization } from "@/components/home/WorkflowVisualization";
import { FinalCTA } from "@/components/site/FinalCTA";

const title = "Wardline — Healthcare operations, brought together";
const description =
  "Manage hospital workflows, clinical operations, and patient experiences through one connected healthcare platform.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <>
      <HeroSection />
      <PositioningSection />
      <FeatureBentoGrid />
      <ProductShowcase />
      <InteractiveDemo />
      <WorkflowVisualization />
      <SolutionsGrid />
      <SecuritySection />
      <FinalCTA />
    </>
  );
}
