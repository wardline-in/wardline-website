import { createFileRoute } from "@tanstack/react-router";

import { FinalCTA } from "@/components/site/FinalCTA";
import { LastUpdated } from "@/components/site/LastUpdated";
import { PageHero } from "@/components/site/PageHero";
import { Render3D } from "@/components/site/Render3D";
import { TeamStory } from "@/components/solutions/TeamStory";
import { TeamsAcrossVisit } from "@/components/solutions/TeamsAcrossVisit";
import { lastUpdated } from "@/content/last-updated";
import { solutions } from "@/content/site";
import { teamVisuals } from "@/content/visuals";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/solutions")({
  staticData: { sitemap: true, lastmod: lastUpdated.solutions },
  component: SolutionsPage,
  head: () =>
    pageHead({
      title: "Hospital Software for Every Team | Wardline",
      description:
        "How Wardline HMS supports hospital administrators, doctors, front-desk and finance teams, each with a view built for their part of a patient visit.",
      path: "/solutions",
      updated: lastUpdated.solutions,
      image: "/og/solutions.jpg",
      breadcrumb: "Solutions",
    }),
});

function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Built for the people who keep healthcare moving."
        lead="Different teams face different problems during the same patient visit. Wardline gives each of them a view built for their work, on one shared platform."
        visual={
          <div
            aria-hidden="true"
            className="hidden w-full max-w-md grid-cols-2 gap-x-6 gap-y-2 justify-self-end lg:grid"
          >
            {solutions.map(({ id }, i) => (
              <Render3D
                key={id}
                visual={teamVisuals[id]}
                sizes="216px"
                decorative
                stage
                stageDelay={i * 1.7}
                className={i % 2 === 1 ? "mt-10 w-full" : "w-full"}
              />
            ))}
          </div>
        }
      >
        <nav aria-label="Solutions by team">
          <ul className="grid max-w-xl gap-2 sm:grid-cols-2">
            {solutions.map(({ id, audience, icon: Icon }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary-dark focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                >
                  <Icon className="size-4 text-primary" aria-hidden="true" />
                  {audience}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <LastUpdated date={lastUpdated.solutions} className="mt-6" />
      </PageHero>

      {solutions.map((solution, i) => (
        <TeamStory key={solution.id} solution={solution} index={i} />
      ))}

      <TeamsAcrossVisit />

      <FinalCTA />
    </>
  );
}
