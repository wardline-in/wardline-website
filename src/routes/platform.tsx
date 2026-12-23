import { createFileRoute } from "@tanstack/react-router";

import { ScreenPreview } from "@/components/dashboard/ScreenPreview";
import { WorkflowDiagram } from "@/components/home/WorkflowVisualization";
import { ModuleNav } from "@/components/platform/ModuleNav";
import { ModuleStory } from "@/components/platform/ModuleStory";
import { OnboardingSteps } from "@/components/platform/OnboardingSteps";
import { CTAButtons } from "@/components/site/CTAButtons";
import { FinalCTA } from "@/components/site/FinalCTA";
import { PageHero } from "@/components/site/PageHero";
import { Parallax } from "@/components/site/Parallax";
import { Render3D } from "@/components/site/Render3D";
import { Reveal } from "@/components/site/Reveal";
import { Container, PointList, Section, SectionHeading } from "@/components/site/Section";
import { modules } from "@/content/site";
import { visuals } from "@/content/visuals";
import { pageHead } from "@/lib/page-head";
import { hmsJsonLd } from "@/lib/structured-data";

export const Route = createFileRoute("/platform")({
  staticData: { sitemap: true },
  component: PlatformPage,
  head: () =>
    pageHead({
      title: "Wardline HMS: How the Hospital Management System Works",
      description:
        "See how Wardline HMS connects patient registration, appointments, case sheets, billing, departments and reports in one cloud hospital management system.",
      path: "/platform",
      image: "/og/platform.jpg",
      breadcrumb: "Platform",
      jsonLd: [hmsJsonLd],
    }),
});

function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform"
        title="One connected platform for healthcare operations."
        lead="Wardline HMS is cloud hospital management software. It brings the everyday work of a hospital into a single system, so patients, clinical teams, departments, and finance all work from the same information."
        visual={
          <Parallax depth={0.4} className="mx-auto w-full max-w-md lg:max-w-none">
            <Render3D
              visual={visuals.hospital}
              sizes="(min-width: 1024px) 480px, (min-width: 480px) 448px, 90vw"
              priority
              stage
              className="w-full"
            />
          </Parallax>
        }
      >
        <CTAButtons lead="demo" />
      </PageHero>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
          <Reveal>
            <SectionHeading
              title="Unified healthcare operations."
              lead="Most hospitals manage registration, appointments, clinical records, and billing in separate places. Wardline treats them as parts of one operation, with a shared overview of what is happening across the organization."
            />
            <PointList
              className="mt-8"
              points={[
                "One patient record shared by every team",
                "One overview of the day's recorded activity",
                "Modules that hand off to each other",
              ]}
            />
          </Reveal>
          <Reveal delay={100}>
            <ScreenPreview screen="overview" />
          </Reveal>
        </div>
      </Section>

      <section id="features" className="border-t border-border bg-surface pt-20 sm:pt-24 lg:pt-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Features"
              title="Six modules, one system."
              lead="Each module does its own job well and shares what it knows with the others. For each one: what it does, the problem it addresses, and what your teams gain."
            />
          </Reveal>
        </Container>
        <ModuleNav />
        <Container className="pt-16 pb-20 sm:pb-24 lg:pb-28">
          <div className="flex flex-col gap-24 lg:gap-32">
            {modules.map((module, i) => (
              <ModuleStory key={module.id} module={module} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <Section>
        <Reveal>
          <SectionHeading
            align="center"
            title="How a visit moves through the platform."
            lead="Each step uses what the previous one recorded, from the first registration to the reports management reads."
          />
        </Reveal>
        <Reveal delay={100} className="mt-16">
          <WorkflowDiagram />
        </Reveal>
      </Section>

      <OnboardingSteps />

      <FinalCTA
        title="See the platform with your own workflows in mind."
        body="Book a demo and walk through the modules that matter most to your organization."
      />
    </>
  );
}
