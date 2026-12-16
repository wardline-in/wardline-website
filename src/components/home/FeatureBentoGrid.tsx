import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { PreviewFrame, TrendChart, Panel } from "@/components/dashboard/kit";
import { InvoicePanel, PatientListPanel, SchedulePanel } from "@/components/dashboard/panels";
import { Render3D } from "@/components/site/Render3D";
import { Reveal } from "@/components/site/Reveal";
import { PointList, Section, SectionHeading } from "@/components/site/Section";
import { visitsLastWeek, visitsThisWeek, weekdays } from "@/content/sample-data";
import { modules, type ModuleId, type PlatformModule } from "@/content/site";
import { visuals, type Visual } from "@/content/visuals";
import { cn } from "@/lib/utils";

/** Text-only cards that carry a small render instead of an interface preview. */
const renders: Partial<Record<ModuleId, Visual>> = {
  clinical: visuals.teamClinicians,
  departments: visuals.featDepartments,
};

const previews: Partial<Record<ModuleId, { label: string; base: number; node: ReactNode }>> = {
  patients: {
    label: "Patient list showing names, departments, and visit status",
    base: 470,
    node: <PatientListPanel rows={5} className="rounded-none border-0" />,
  },
  appointments: {
    label: "Appointment schedule listing today's appointments and their status",
    base: 330,
    node: <SchedulePanel rows={5} className="rounded-none border-0" />,
  },
  billing: {
    label: "Bills list showing patients, amounts, and payment status",
    base: 470,
    node: <InvoicePanel rows={3} className="rounded-none border-0" />,
  },
  analytics: {
    label: "Line chart comparing patient visits this week with last week",
    base: 470,
    node: (
      <Panel title="Patient visits" meta="This week vs last week" className="rounded-none border-0">
        <TrendChart
          series={visitsThisWeek}
          compare={visitsLastWeek}
          labels={weekdays}
          className="[&>svg]:h-36"
        />
      </Panel>
    ),
  },
};

/** Bento placement per module on large screens. */
const layout: Record<ModuleId, { cell: string; split: boolean }> = {
  patients: { cell: "lg:col-span-4", split: true },
  appointments: { cell: "lg:col-span-2 lg:row-span-2", split: false },
  clinical: { cell: "lg:col-span-2", split: false },
  billing: { cell: "lg:col-span-2", split: false },
  departments: { cell: "lg:col-span-2", split: false },
  analytics: { cell: "lg:col-span-4", split: true },
};

function FeatureCard({ module, index }: { module: PlatformModule; index: number }) {
  const { id, title, summary, points, icon: Icon } = module;
  const preview = previews[id];
  const render = renders[id];
  const { cell, split } = layout[id];
  // Billing keeps its preview for the wider tablet layout only; on desktop it is a compact text card.
  const previewClass = id === "billing" ? "lg:hidden" : "";

  return (
    <Reveal delay={(index % 3) * 80} className={cn("md:col-span-1", cell)}>
      <article className="group relative flex h-full flex-col rounded-[1.25rem] border border-border bg-card p-6 shadow-card transition-[border-color,box-shadow,translate] duration-300 ease-out hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-float motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8">
        {render ? (
          <Render3D
            visual={render}
            sizes="72px"
            decorative
            className="render-tilt pointer-events-none absolute top-3 right-5 w-[4.5rem]"
          />
        ) : null}
        <div className={cn("flex flex-1 flex-col gap-8", split && "lg:flex-row lg:items-center")}>
          <div className={cn(split && "lg:w-[42%] lg:shrink-0")}>
            <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary-dark transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground motion-reduce:transition-none">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="type-card mt-5">
              <Link
                to="/platform"
                hash={id}
                className="inline-flex items-center gap-1.5 rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
              >
                {title}
                <ArrowUpRight
                  className="size-4 text-muted-foreground transition-[color,translate] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Link>
            </h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{summary}</p>
            <PointList points={points} className="mt-5" />
          </div>
          {preview ? (
            <PreviewFrame
              base={preview.base}
              label={preview.label}
              className={cn("mt-auto min-w-0 flex-1", split && "lg:mt-0", previewClass)}
              frameClassName="rounded-xl shadow-none"
            >
              {preview.node}
            </PreviewFrame>
          ) : null}
        </div>
      </article>
    </Reveal>
  );
}

export function FeatureBentoGrid() {
  return (
    <Section tone="surface" id="platform">
      <Reveal>
        <SectionHeading
          eyebrow="The platform"
          title="One platform. Connected workflows."
          lead="Bring essential healthcare operations together in a unified digital environment."
        />
      </Reveal>
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {modules.map((module, index) => (
          <FeatureCard key={module.id} module={module} index={index} />
        ))}
      </div>
      <p className="mt-6 text-xs text-muted-foreground">
        Interface previews show illustrative sample data.
      </p>
    </Section>
  );
}
