import { createFileRoute } from "@tanstack/react-router";

import { ScreenPreview, type ScreenId } from "@/components/dashboard/ScreenPreview";
import { FinalCTA } from "@/components/site/FinalCTA";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Container, Eyebrow } from "@/components/site/Section";
import { solutions, type SolutionId } from "@/content/site";
import { pageHead } from "@/lib/page-head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/solutions")({
  component: SolutionsPage,
  head: () =>
    pageHead({
      title: "Solutions — Wardline",
      description:
        "How Wardline supports hospital administrators, doctors and clinicians, front-desk teams, and finance teams with connected healthcare software.",
      path: "/solutions",
    }),
});

const screenFor: Record<SolutionId, ScreenId> = {
  administrators: "analytics",
  clinicians: "clinical",
  "front-desk": "appointments",
  finance: "billing",
};

function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Built for the people who keep healthcare moving."
        lead="Different teams face different problems during the same patient visit. Wardline gives each of them a view built for their work, on one shared platform."
      >
        <nav aria-label="Solutions by team">
          <ul className="flex flex-wrap gap-2">
            {solutions.map(({ id, audience, icon: Icon }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary-dark focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                >
                  <Icon className="size-4 text-primary" aria-hidden="true" />
                  {audience}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {solutions.map(({ id, audience, heading, intro, problems }, i) => (
        <section
          key={id}
          id={id}
          className={cn("py-20 sm:py-24 lg:py-28", i % 2 === 1 && "bg-surface")}
        >
          <Container>
            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
              <Reveal className={cn("lg:col-span-5", i % 2 === 1 && "lg:order-2")}>
                <Eyebrow className="mb-4">{audience}</Eyebrow>
                <h2 className="text-3xl leading-[1.12] font-bold text-balance sm:text-4xl">
                  {heading}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{intro}</p>
                <dl className="mt-10 flex flex-col divide-y divide-border border-y border-border">
                  {problems.map((problem, n) => (
                    <div key={problem.title} className="flex gap-5 py-6">
                      <span
                        aria-hidden="true"
                        className="font-display text-sm font-bold text-primary-dark tabular-nums"
                      >
                        0{n + 1}
                      </span>
                      <div>
                        <dt className="font-display text-base font-bold">{problem.title}</dt>
                        <dd className="mt-1.5 leading-relaxed text-muted-foreground">
                          {problem.body}
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </Reveal>
              <Reveal delay={100} className="lg:sticky lg:top-28 lg:col-span-7">
                <ScreenPreview screen={screenFor[id]} />
              </Reveal>
            </div>
          </Container>
        </section>
      ))}

      <FinalCTA />
    </>
  );
}
