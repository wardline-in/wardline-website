import { Link } from "@tanstack/react-router";

import { Render3D } from "@/components/site/Render3D";
import { PointList, Section, SectionHeading } from "@/components/site/Section";
import { solutions } from "@/content/site";
import { teamVisuals } from "@/content/visuals";

export function SolutionsGrid() {
  return (
    <Section>
      <SectionHeading
        title="Built for the people who keep healthcare moving."
        lead="Each team gets a view designed for its work, connected to everyone else's."
      />
      <div className="mt-14 grid gap-px overflow-hidden rounded-[1.25rem] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {solutions.map(({ id, audience, points }) => (
          <div key={id} className="bg-card">
            <article className="group relative flex h-full flex-col p-7 transition-colors duration-300 hover:bg-surface sm:p-8">
              <Render3D
                visual={teamVisuals[id]}
                sizes="112px"
                decorative
                className="render-tilt -ml-2 w-28"
              />
              <h3 className="type-card mt-4">{audience}</h3>
              <PointList points={points} className="mt-5 mb-8" />
              <Link
                to="/solutions"
                hash={id}
                className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary-dark underline-offset-4 after:absolute after:inset-0 group-hover:underline focus-visible:underline focus-visible:outline-hidden"
              >
                Learn more
                <span className="sr-only"> about Wardline for {audience}</span>
              </Link>
            </article>
          </div>
        ))}
      </div>
    </Section>
  );
}
