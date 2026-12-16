import { createFileRoute } from "@tanstack/react-router";

import { ScreenPreview } from "@/components/dashboard/ScreenPreview";
import { WorkflowDiagram } from "@/components/home/WorkflowVisualization";
import { CTAButtons } from "@/components/site/CTAButtons";
import { FinalCTA } from "@/components/site/FinalCTA";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Container, Eyebrow, PointList, Section, SectionHeading } from "@/components/site/Section";
import { modules } from "@/content/site";
import { pageHead } from "@/lib/page-head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/platform")({
  component: PlatformPage,
  head: () =>
    pageHead({
      title: "Platform — Wardline",
      description:
        "The Wardline platform connects patient management, appointments, clinical workflows, billing, departments, and reporting in one system.",
      path: "/platform",
    }),
});

function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform"
        title="One connected platform for healthcare operations."
        lead="Wardline brings the everyday work of a hospital into a single system, so patients, clinical teams, departments, and finance all work from the same information."
      >
        <CTAButtons lead="demo" />
      </PageHero>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
          <Reveal>
            <SectionHeading
              eyebrow="Unified operations"
              title="Unified healthcare operations."
              lead="Most hospitals manage registration, appointments, clinical records, and billing in separate places. Wardline treats them as parts of one operation, with a shared overview of what is happening across the organization."
            />
            <PointList
              className="mt-8"
              points={[
                "One patient record shared by every team",
                "A live overview of the day's activity",
                "Modules that hand off to each other",
              ]}
            />
          </Reveal>
          <Reveal delay={100}>
            <ScreenPreview screen="overview" />
          </Reveal>
        </div>
      </Section>

      <section id="features" className="border-t border-border bg-surface py-20 sm:py-24 lg:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Features"
              title="Six modules, one system."
              lead="Each module does its own job well and shares what it knows with the others."
            />
          </Reveal>
          <div className="mt-16 flex flex-col gap-20 lg:gap-28">
            {modules.map(({ id, title, summary, detail, points, icon: Icon }, i) => (
              <article
                key={id}
                id={id}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <Reveal className={cn("lg:col-span-4", i % 2 === 1 && "lg:order-2")}>
                  <span className="flex size-12 items-center justify-center rounded-xl border border-border bg-card text-primary-dark shadow-card">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <Eyebrow className="mt-6">
                    Module {i + 1} of {modules.length}
                  </Eyebrow>
                  <h3 className="mt-3 text-2xl leading-tight font-bold sm:text-3xl">{title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-foreground/80">{summary}</p>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{detail}</p>
                  <PointList points={points} className="mt-6" />
                </Reveal>
                <Reveal delay={100} className="lg:col-span-8">
                  <ScreenPreview screen={id} />
                </Reveal>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <Section>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Platform workflow"
            title="How a visit moves through the platform."
            lead="Each step uses what the previous one recorded, from the first registration to the reports management reads."
          />
        </Reveal>
        <Reveal delay={100} className="mt-16">
          <WorkflowDiagram />
        </Reveal>
      </Section>

      <FinalCTA
        title="See the platform with your own workflows in mind."
        body="Book a demo and walk through the modules that matter most to your organization."
      />
    </>
  );
}
