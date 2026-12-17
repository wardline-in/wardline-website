import { createFileRoute } from "@tanstack/react-router";

import { LeadershipSection } from "@/components/about/LeadershipSection";
import { FinalCTA } from "@/components/site/FinalCTA";
import { PageHero } from "@/components/site/PageHero";
import { Render3D } from "@/components/site/Render3D";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, Section, SectionHeading } from "@/components/site/Section";
import { values } from "@/content/site";
import { visuals } from "@/content/visuals";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  component: AboutPage,
  head: () =>
    pageHead({
      title: "About — Wardline",
      description:
        "Wardline is a healthcare technology company focused on simplifying healthcare operations through connected software.",
      path: "/about",
      image: "/og/about.jpg",
      type: "AboutPage",
    }),
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Wardline"
        title="A healthcare technology company focused on simpler operations."
        lead="Wardline builds connected software for hospitals and healthcare organizations. We believe the work behind patient care runs better when the systems supporting it work together."
        visual={
          <Render3D
            visual={visuals.abstractCluster}
            sizes="320px"
            decorative
            eager
            className="motion-float mx-auto hidden w-80 lg:block"
          />
        }
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="flex h-full flex-col rounded-[1.25rem] bg-ink p-8 text-ink-foreground sm:p-12">
              <p className="type-eyebrow text-aqua">Our mission</p>
              <h2 className="type-h3 mt-6">
                Make healthcare operations simpler, more connected, and more accessible.
              </h2>
            </article>
          </Reveal>
          <Reveal delay={100}>
            <article className="flex h-full flex-col rounded-[1.25rem] border border-border bg-surface p-8 sm:p-12">
              <Eyebrow>Our vision</Eyebrow>
              <h2 className="type-h3 mt-6">
                Build technology that helps healthcare organizations operate with greater clarity
                and efficiency.
              </h2>
            </article>
          </Reveal>
        </div>

        <Reveal className="mt-20 grid gap-8 lg:mt-28 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading title="What we work on." />
            <Render3D
              visual={visuals.featDepartments}
              sizes="160px"
              decorative
              className="mt-8 hidden w-40 lg:block"
            />
          </div>
          <div className="type-lead flex max-w-xl flex-col gap-5 text-muted-foreground">
            <p>
              Wardline is the company and technology brand behind a platform for healthcare
              operations: patient management, appointments, clinical workflows, billing,
              departments, and reporting, designed as parts of one system.
            </p>
            <p>
              We focus on the operational side of healthcare, the registration desks, schedules,
              case sheets, and bills that every visit depends on, and on making those pieces work
              together.
            </p>
          </div>
        </Reveal>
      </Section>

      <LeadershipSection />

      <Section tone="surface">
        <Reveal>
          <SectionHeading eyebrow="Values" title="What guides how we build." />
        </Reveal>
        <ol className="mt-14 grid gap-x-12 border-t border-border sm:grid-cols-2">
          {values.map(({ title, body }, i) => (
            <li key={title} className="border-b border-border">
              <Reveal delay={(i % 2) * 80} className="flex gap-6 py-8 sm:py-10">
                <span
                  aria-hidden="true"
                  className="font-display text-sm font-bold text-primary-dark tabular-nums"
                >
                  0{i + 1}
                </span>
                <div>
                  <h3 className="type-card">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <FinalCTA />
    </>
  );
}
