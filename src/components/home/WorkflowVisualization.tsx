import { Link2 } from "lucide-react";
import { useRef } from "react";

import { Render3D } from "@/components/site/Render3D";
import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";
import { workflowSteps } from "@/content/site";
import { stepVisuals } from "@/content/visuals";
import { cn } from "@/lib/utils";

import { useWorkflowProgress } from "./use-workflow-progress";

const ease = "duration-(--dur-standard) ease-(--ease-out) motion-reduce:transition-none";

/**
 * Six connected steps over a shared platform bar. Steps light up one after another as the visitor
 * scrolls through them, and each connector fills towards the next step; without motion or
 * JavaScript every step is shown lit.
 */
export function WorkflowDiagram() {
  const listRef = useRef<HTMLOListElement>(null);
  const total = workflowSteps.length;
  const reached = useWorkflowProgress(listRef, total);

  return (
    <div>
      <ol ref={listRef} className="grid gap-y-0 sm:grid-cols-3 sm:gap-y-10 lg:grid-cols-6">
        {workflowSteps.map(({ title, body, icon: Icon }, i) => {
          const last = i === total - 1;
          const on = i < reached;
          const current = on && i === reached - 1 && reached < total;
          const render = stepVisuals[i];
          return (
            <li
              key={title}
              className="relative flex gap-4 pb-8 sm:flex-col sm:items-center sm:gap-0 sm:px-3 sm:pb-0 sm:text-center"
            >
              {/* Connector: vertical on phones, horizontal from this node to the next on wider screens. */}
              {!last ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-20 bottom-0 left-10 w-px overflow-hidden bg-border sm:top-12 sm:bottom-auto sm:left-[calc(50%+3.25rem)] sm:h-px sm:w-[calc(100%-6.5rem)]",
                    i === 2 && "sm:max-lg:hidden",
                  )}
                >
                  <span
                    className={cn(
                      "block size-full origin-top bg-primary transition-[scale] duration-(--dur-reveal) ease-(--ease-out) motion-reduce:transition-none sm:origin-left",
                      i + 1 < reached ? "scale-100" : "scale-y-0 sm:scale-x-0 sm:scale-y-100",
                    )}
                  />
                </span>
              ) : null}
              <span
                className={cn(
                  "group relative flex size-20 shrink-0 items-center justify-center text-muted-foreground sm:size-24",
                )}
              >
                {render ? (
                  <Render3D
                    visual={render}
                    sizes="96px"
                    decorative
                    className={cn(
                      "render-tilt w-full transition-[opacity,filter,scale]",
                      ease,
                      on ? "opacity-100" : "opacity-45 grayscale",
                      current && "render-pop scale-110",
                    )}
                  />
                ) : (
                  <Icon className="size-6" aria-hidden="true" />
                )}
                <span
                  className={cn(
                    "absolute top-0 right-0 flex size-5 items-center justify-center rounded-full text-[0.6875rem] font-bold transition-colors",
                    ease,
                    on
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground",
                  )}
                >
                  {i + 1}
                </span>
              </span>
              <div
                className={cn(
                  "transition-opacity sm:mt-5",
                  ease,
                  on ? "opacity-100" : "opacity-60",
                )}
              >
                <h3 className="type-label">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div
        className={cn(
          "mt-2 flex items-center justify-center gap-3 rounded-2xl border px-5 py-4 text-center transition-[background-color,border-color] sm:mt-10",
          ease,
          reached === total ? "border-primary/25 bg-accent" : "border-border bg-card",
        )}
      >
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
