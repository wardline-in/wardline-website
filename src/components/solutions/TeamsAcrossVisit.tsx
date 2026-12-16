import { ArrowRight } from "lucide-react";
import { Fragment } from "react";

import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";
import { solutions, workflowSteps } from "@/content/site";

/**
 * A visit as a relay: each operational team owns a stage of consecutive steps and hands on to the
 * next, while the oversight team frames all of them.
 */
export function TeamsAcrossVisit() {
  const overseers = solutions.filter((s) => s.involvement === "oversight");
  const stages = solutions
    .filter((s) => s.involvement === "operational")
    .sort((a, b) => (a.steps[0] ?? 0) - (b.steps[0] ?? 0));

  return (
    <Section className="border-t border-border">
      <Reveal>
        <SectionHeading
          eyebrow="Connected workflows"
          title="Four teams, one visit."
          lead="Four teams contribute at different points in the patient journey. Each works from shared information, helping the hospital coordinate the visit from registration through reporting."
        />
      </Reveal>

      <Reveal delay={100} className="mt-12">
        <div className="rounded-3xl border-2 border-dashed border-primary/30 bg-accent/40 p-4 sm:p-6">
          {overseers.map(({ id, audience, icon: Icon }) => (
            <div
              key={id}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 px-1 pb-4 sm:px-2 sm:pb-6"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-card text-primary-dark">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-[0.14em] text-primary-dark uppercase">
                  Cross-workflow oversight
                </p>
                <a
                  href={`#${id}`}
                  className="rounded-sm font-display text-lg font-bold transition-colors hover:text-primary-dark focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                >
                  {audience}
                </a>
              </div>
              <p className="text-sm text-muted-foreground sm:ml-auto">
                Oversees all {workflowSteps.length} steps, from registration through reporting
              </p>
            </div>
          ))}

          <ol className="flex flex-col items-stretch gap-3 lg:flex-row">
            {stages.map(({ id, audience, steps, icon: Icon }, n) => (
              <Fragment key={id}>
                {n > 0 ? (
                  <li aria-hidden="true" className="flex items-center justify-center">
                    <ArrowRight className="size-5 rotate-90 text-primary lg:rotate-0" />
                  </li>
                ) : null}
                <li className="flex-1 rounded-2xl border border-border bg-card p-6 shadow-card transition-[transform,border-color] duration-(--dur-standard) ease-(--ease-out) hover:-translate-y-1 hover:border-primary/40 motion-reduce:transform-none motion-reduce:transition-none">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-foreground">
                        Operational responsibility
                      </p>
                      <a
                        href={`#${id}`}
                        className="rounded-sm font-display text-lg leading-tight font-bold transition-colors hover:text-primary-dark focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                      >
                        {audience}
                      </a>
                    </div>
                  </div>
                  <ul className="mt-6 flex flex-col gap-4 border-t border-border pt-5">
                    {steps.map((i) => {
                      const step = workflowSteps[i];
                      if (!step) return null;
                      return (
                        <li key={step.title} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent font-display text-xs font-bold text-primary-dark tabular-nums"
                          >
                            {i + 1}
                          </span>
                          <span className="min-w-0">
                            <span className="block font-semibold">
                              <span className="sr-only">Step {i + 1}: </span>
                              {step.title}
                            </span>
                            <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">
                              {step.body}
                            </span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              </Fragment>
            ))}
          </ol>
        </div>
      </Reveal>
    </Section>
  );
}
