import { CircleAlert, Route as RouteIcon, UsersRound } from "lucide-react";

import { ScreenPreview } from "@/components/dashboard/ScreenPreview";
import { Reveal, RevealItem } from "@/components/site/Reveal";
import { Eyebrow, PointList } from "@/components/site/Section";
import { WorkflowStrip } from "@/components/site/WorkflowStrip";
import { modules, type PlatformModule } from "@/content/site";
import { cn } from "@/lib/utils";

const facetIcon = "size-4 shrink-0 text-primary-dark";

/** One module: what it does beside its live preview, then the problem, its place in a visit, and who gains. */
export function ModuleStory({ module, index }: { module: PlatformModule; index: number }) {
  const { id, title, summary, detail, points, problem, fits, value, steps, icon: Icon } = module;
  const flipped = index % 2 === 1;

  return (
    <article id={id} className="scroll-mt-36">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className={cn("lg:col-span-4", flipped && "lg:order-2")}>
          <span className="flex size-12 items-center justify-center rounded-xl border border-border bg-card text-primary-dark shadow-card">
            <Icon className="size-6" aria-hidden="true" />
          </span>
          <Eyebrow className="mt-6">
            Module {index + 1} of {modules.length}
          </Eyebrow>
          <h3 className="mt-3 text-2xl leading-tight font-bold sm:text-3xl">{title}</h3>
          <p className="mt-3 text-lg leading-relaxed text-foreground/80">{summary}</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">{detail}</p>
          <PointList points={points} className="mt-6" />
        </Reveal>
        <Reveal delay={100} className="lg:col-span-8">
          <ScreenPreview screen={id} />
        </Reveal>
      </div>

      <Reveal
        stagger
        className="mt-10 rounded-[1.25rem] border border-border bg-card p-6 shadow-card sm:p-8"
      >
        <dl className="grid gap-8 md:grid-cols-3 md:gap-10">
          <RevealItem>
            <dt className="flex items-center gap-2 font-display text-sm font-bold">
              <CircleAlert className={facetIcon} aria-hidden="true" />
              The problem it addresses
            </dt>
            <dd className="mt-2 leading-relaxed text-muted-foreground">{problem}</dd>
          </RevealItem>
          <RevealItem>
            <dt className="flex items-center gap-2 font-display text-sm font-bold">
              <RouteIcon className={facetIcon} aria-hidden="true" />
              Where it fits
            </dt>
            <dd className="mt-2 leading-relaxed text-muted-foreground">{fits}</dd>
          </RevealItem>
          <RevealItem>
            <dt className="flex items-center gap-2 font-display text-sm font-bold">
              <UsersRound className={facetIcon} aria-hidden="true" />
              What teams gain
            </dt>
            <dd className="mt-2 leading-relaxed text-muted-foreground">{value}</dd>
          </RevealItem>
        </dl>
        <RevealItem className="mt-8 border-t border-border pt-6">
          <WorkflowStrip active={steps} label={`Where ${title} fits in a patient visit`} />
        </RevealItem>
      </Reveal>
    </article>
  );
}
