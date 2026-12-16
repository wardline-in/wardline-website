import { Render3D } from "@/components/site/Render3D";
import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";
import { positioning } from "@/content/site";
import { visuals } from "@/content/visuals";

/** One render per positioning statement, in the order of `positioning`. */
const renders = [visuals.abstractCluster, visuals.stepDocumentation, visuals.stepReporting];

export function PositioningSection() {
  return (
    <Section className="border-t border-border">
      <Reveal>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <SectionHeading title="Technology that brings healthcare together." />
          <p className="type-lead max-w-xl text-muted-foreground lg:pt-2">
            Hospitals run on many moving parts: registration desks, consulting rooms, departments,
            and billing counters, each with its own way of working. Wardline's mission is to
            simplify these workflows by connecting them, so information moves with the patient and
            teams spend less time coordinating and more time on care.
          </p>
        </div>
      </Reveal>
      <Reveal delay={100}>
        <dl className="mt-14 grid border-t border-border sm:grid-cols-3">
          {positioning.map(({ title, body, icon: Icon }, i) => {
            const render = renders[i];
            return (
              <div
                key={title}
                className={
                  "group border-b border-border py-8 sm:border-b-0 sm:py-10 " +
                  (i > 0 ? "sm:border-l sm:pl-8 " : "") +
                  (i < positioning.length - 1 ? "sm:pr-8" : "")
                }
              >
                {render ? (
                  <Render3D visual={render} sizes="80px" decorative className="render-tilt w-20" />
                ) : (
                  <Icon className="size-5 text-primary" aria-hidden="true" />
                )}
                <dt className="type-card mt-4">{title}</dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">{body}</dd>
              </div>
            );
          })}
        </dl>
      </Reveal>
    </Section>
  );
}
