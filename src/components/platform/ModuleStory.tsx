import { CircleAlert, UsersRound } from "lucide-react";

import { ScreenPreview } from "@/components/dashboard/ScreenPreview";
import { Render3D } from "@/components/site/Render3D";
import { Reveal, RevealItem } from "@/components/site/Reveal";
import { Eyebrow, PointList } from "@/components/site/Section";
import { modules, type PlatformModule } from "@/content/site";
import { moduleVisuals } from "@/content/visuals";
import { cn } from "@/lib/utils";

const facetIcon = "size-4 shrink-0 text-primary-dark";

/** One module: what it does beside its preview, then the problem it addresses and who gains. */
export function ModuleStory({ module, index }: { module: PlatformModule; index: number }) {
  const { id, title, summary, detail, points, problem, value } = module;
  const flipped = index % 2 === 1;

  return (
    <article id={id} className="scroll-mt-36">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className={cn("lg:col-span-4", flipped && "lg:order-2")}>
          <Render3D visual={moduleVisuals[id]} sizes="72px" decorative className="w-[4.5rem]" />
          <Eyebrow className="mt-6">
            Module {index + 1} of {modules.length}
          </Eyebrow>
          <h3 className="type-h3 mt-3">{title}</h3>
          <p className="type-lead mt-4 text-foreground/80">{summary}</p>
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
        <dl className="grid gap-8 md:grid-cols-2 md:gap-10">
          <RevealItem>
            <dt className="flex items-center gap-2 font-display text-sm font-bold">
              <CircleAlert className={facetIcon} aria-hidden="true" />
              The problem it addresses
            </dt>
            <dd className="mt-2 leading-relaxed text-muted-foreground">{problem}</dd>
          </RevealItem>
          <RevealItem>
            <dt className="flex items-center gap-2 font-display text-sm font-bold">
              <UsersRound className={facetIcon} aria-hidden="true" />
              What teams gain
            </dt>
            <dd className="mt-2 leading-relaxed text-muted-foreground">{value}</dd>
          </RevealItem>
        </dl>
      </Reveal>
    </article>
  );
}
