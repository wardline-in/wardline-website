import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Render3D } from "@/components/site/Render3D";
import { Reveal, RevealItem } from "@/components/site/Reveal";
import { PointList, Section, SectionHeading } from "@/components/site/Section";
import { solutions } from "@/content/site";
import { teamVisuals } from "@/content/visuals";

export function SolutionsGrid() {
  return (
    <Section>
      <Reveal>
        <SectionHeading
          eyebrow="Solutions"
          title="Built for the people who keep healthcare moving."
          lead="Each team gets a view designed for its work, connected to everyone else's."
        />
      </Reveal>
      <Reveal
        stagger
        className="mt-14 grid gap-px overflow-hidden rounded-[1.25rem] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4"
      >
        {solutions.map(({ id, audience, points }) => (
          <RevealItem key={id} className="bg-card">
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
                className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary-dark after:absolute after:inset-0 focus-visible:underline focus-visible:outline-hidden"
              >
                Learn more
                <span className="sr-only"> about Wardline for {audience}</span>
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Link>
            </article>
          </RevealItem>
        ))}
      </Reveal>
    </Section>
  );
}
