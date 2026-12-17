import { BedDouble, Clock3, DoorOpen, type LucideIcon } from "lucide-react";

import { Reveal, RevealItem } from "@/components/site/Reveal";
import { PointList, Section, SectionHeading } from "@/components/site/Section";
import { demoPage } from "@/content/site";
import { guides } from "@/lib/bed-demo";

const tips: { title: string; summary: string; steps: string[]; icon: LucideIcon }[] = [
  { ...guides.admit, steps: guides.admit.steps.map((s) => s.label), icon: BedDouble },
  { ...guides.discharge, steps: guides.discharge.steps.map((s) => s.label), icon: DoorOpen },
  { ...demoPage.shiftTip, steps: [], icon: Clock3 },
];

/** What to try in the bed demo: its two guided tasks, plus switching shifts. */
export function DemoGuides() {
  return (
    <Section tone="surface">
      <Reveal>
        <SectionHeading eyebrow={demoPage.tryEyebrow} title={demoPage.tryTitle} />
      </Reveal>
      <Reveal stagger className="mt-14 grid gap-4 md:grid-cols-3">
        {tips.map(({ title, summary, steps, icon: Icon }, i) => (
          <RevealItem key={title}>
            <article className="flex h-full flex-col rounded-[1.25rem] border border-border bg-card p-7">
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary-dark">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span
                  aria-hidden="true"
                  className="font-display text-sm font-bold text-primary-dark tabular-nums"
                >
                  0{i + 1}
                </span>
              </div>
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
