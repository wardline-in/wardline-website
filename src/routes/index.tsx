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
import { pageHead } from "@/lib/page-head";

const title = "Wardline — Healthcare operations, brought together";
const description =
  "Manage hospital workflows, clinical operations, and patient experiences through one connected healthcare platform.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  component: Index,
  head: () => pageHead({ title, description, path: "/", image: "/og/home.jpg" }),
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
