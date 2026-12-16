import { Link2 } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";
import { workflowSteps } from "@/content/site";
import { cn } from "@/lib/utils";

/** Six connected steps over a shared platform bar. */
export function WorkflowDiagram() {
  return (
    <div>
      <ol className="grid gap-y-0 sm:grid-cols-3 sm:gap-y-10 lg:grid-cols-6">
        {workflowSteps.map(({ title, body, icon: Icon }, i) => {
          const last = i === workflowSteps.length - 1;
          return (
            <li
              key={title}
              className={cn(
                "relative flex gap-4 pb-8 sm:flex-col sm:items-center sm:gap-0 sm:px-3 sm:pb-0 sm:text-center",
                // Connector: vertical on phones, horizontal from this node to the next on wider screens.
                !last &&
                  "before:absolute before:top-14 before:bottom-0 before:left-7 before:w-px before:bg-border sm:before:top-7 sm:before:bottom-auto sm:before:left-[calc(50%+2.25rem)] sm:before:h-px sm:before:w-[calc(100%-4.5rem)]",
                i === 2 && "sm:max-lg:before:hidden",
              )}
            >
              <span className="relative flex size-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-card text-primary-dark shadow-card">
                <Icon className="size-6" aria-hidden="true" />
                <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-primary text-[0.6875rem] font-bold text-primary-foreground">
                  {i + 1}
                </span>
              </span>
              <div className="sm:mt-5">
                <h3 className="font-display text-base font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-2 flex items-center justify-center gap-3 rounded-2xl border border-primary/25 bg-accent px-5 py-4 text-center sm:mt-10">
        <Link2 className="size-4 shrink-0 text-primary-dark" aria-hidden="true" />
        <p className="text-sm font-medium text-primary-dark">
          One Wardline platform: the same patient record carries through every step.
        </p>
      </div>
    </div>
  );
}

export function WorkflowVisualization() {
  return (
    <Section tone="surface">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="How it works"
          title="Every workflow, working together."
          lead="A patient's visit touches many teams. On Wardline, each step picks up where the last one finished."
        />
      </Reveal>
      <Reveal delay={100} className="mt-16">
        <WorkflowDiagram />
      </Reveal>
    </Section>
  );
}
