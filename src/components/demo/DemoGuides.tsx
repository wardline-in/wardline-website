import { Render3D } from "@/components/site/Render3D";
import { Reveal, RevealItem } from "@/components/site/Reveal";
import { PointList, Section, SectionHeading } from "@/components/site/Section";
import { answers, demoPage } from "@/content/site";
import { bedVisuals, visuals, type Visual } from "@/content/visuals";
import { guides } from "@/lib/bed-demo";

const tips: { title: string; summary: string; steps: string[]; visual: Visual }[] = [
  { ...guides.admit, steps: guides.admit.steps.map((s) => s.label), visual: bedVisuals.available },
  {
    ...guides.discharge,
    steps: guides.discharge.steps.map((s) => s.label),
    visual: bedVisuals.discharging,
  },
  { ...demoPage.shiftTip, steps: [], visual: visuals.stepAppointment },
];

/** What to try in the bed demo: its two guided tasks, plus switching shifts. */
export function DemoGuides() {
  return (
    <Section tone="surface">
      <Reveal>
        <SectionHeading {...answers.bedDemo} />
      </Reveal>
      <Reveal stagger className="mt-14 grid gap-4 md:grid-cols-3">
        {tips.map(({ title, summary, steps, visual }) => (
          <RevealItem key={title}>
            <article className="flex h-full flex-col rounded-[1.25rem] border border-border bg-card p-7">
              <Render3D visual={visual} sizes="56px" decorative className="w-14" />
              <h3 className="type-card mt-6">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{summary}</p>
              {steps.length > 0 ? <PointList points={steps} className="mt-5" /> : null}
            </article>
          </RevealItem>
        ))}
      </Reveal>
    </Section>
  );
}
