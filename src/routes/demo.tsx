import { createFileRoute } from "@tanstack/react-router";

import { BedDemo } from "@/components/demo/BedDemo";
import { DemoGuides } from "@/components/demo/DemoGuides";
import { FinalCTA } from "@/components/site/FinalCTA";
import { PageHero } from "@/components/site/PageHero";
import { Render3D } from "@/components/site/Render3D";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { demoPage } from "@/content/site";
import { visuals } from "@/content/visuals";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/demo")({
  staticData: { sitemap: true },
  component: DemoPage,
  head: () =>
    pageHead({
      title: "Hospital Bed Management Demo | Wardline",
      description:
        "Try hospital bed management in your browser: move beds through discharge and cleaning, then admit patients. No sign-up, sample data, nothing saved.",
      path: "/demo",
      image: "/og/home.jpg",
      breadcrumb: "Bed demo",
    }),
});

function DemoPage() {
  return (
    <>
      <PageHero
        eyebrow={demoPage.eyebrow}
        title={demoPage.title}
        lead={demoPage.lead}
        visual={
          <Render3D
            visual={visuals.wardDesk}
            sizes="320px"
            stage
            className="mx-auto hidden w-80 lg:block"
          />
        }
      />

      <Section className="pt-12 sm:pt-16 lg:pt-20">
        <Reveal>
          <BedDemo />
          <p className="mt-3 text-xs text-muted-foreground">{demoPage.note}</p>
        </Reveal>
      </Section>

      <DemoGuides />
      <FinalCTA />
    </>
  );
}
