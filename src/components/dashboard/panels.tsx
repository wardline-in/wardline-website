import { Check } from "lucide-react";

import {
  activity,
  departments,
  doctors,
  invoices,
  journey,
  patients,
  queue,
  schedule,
  visitsLastWeek,
  visitsThisWeek,
  weekdays,
} from "@/content/sample-data";
import { cn } from "@/lib/utils";

import { Avatar, Panel, ProgressBar, StatusPill, TrendChart } from "./kit";

export function VisitsPanel({ className }: { className?: string }) {
  return (
    <Panel title="Patient visits" meta="This week vs last week" className={className}>
      <div className="mb-2 flex items-center gap-4 text-2xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-primary" /> This week
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-aqua" /> Last week
        </span>
      </div>
      <TrendChart
        series={visitsThisWeek}
        compare={visitsLastWeek}
        labels={weekdays}
        className="[&>svg]:h-28"
      />
    </Panel>
  );
}

export function SchedulePanel({
  className,
  rows = 5,
}: {
  className?: string | undefined;
  rows?: number;
}) {
  return (
    <Panel title="Appointment schedule" meta="Today" className={className}>
      <div className="flex flex-col divide-y divide-border">
        {schedule.slice(0, rows).map((a) => (
          <div
            key={a.time}
            data-anim="row"
            className="flex items-center gap-3 py-2 first:pt-0 last:pb-0"
          >
            <span className="w-9 text-2xs font-semibold text-muted-foreground">{a.time}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium">{a.patient}</p>
              <p className="truncate text-2xs text-muted-foreground">
                {a.doctor} · {a.dept}
              </p>
            </div>
            <StatusPill tone={a.tone}>{a.status}</StatusPill>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function ActivityPanel({
  className,
  rows = 5,
}: {
  className?: string | undefined;
  rows?: number;
}) {
  return (
    <Panel title="Recent patient activity" meta="Live" className={className}>
      <div className="grid grid-cols-[1.4fr_1.5fr_1.1fr_auto] gap-x-3 text-2xs">
        {["Patient", "Activity", "Department", "Status"].map((h) => (
          <span
            key={h}
            className="border-b border-border pb-1.5 text-3xs font-semibold tracking-wider text-muted-foreground uppercase"
          >
            {h}
          </span>
        ))}
        {activity.slice(0, rows).map((row) => (
          <div
            key={row.id}
            data-anim="row"
            className="col-span-4 grid grid-cols-subgrid items-center border-b border-border py-2 last:border-b-0 last:pb-0"
          >
            <span className="flex min-w-0 items-center gap-2">
              <Avatar name={row.patient} className="size-5" />
              <span className="min-w-0">
                <span className="block truncate text-xs font-medium">{row.patient}</span>
                <span className="block text-3xs text-muted-foreground">{row.id}</span>
              </span>
            </span>
            <span className="truncate text-muted-foreground">
              {row.event} · {row.time}
            </span>
            <span className="truncate text-muted-foreground">{row.dept}</span>
            <StatusPill tone={row.tone}>{row.status}</StatusPill>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function DepartmentPanel({
  className,
  rows = 5,
}: {
  className?: string | undefined;
  rows?: number;
}) {
  return (
    <Panel title="Department activity" meta="Patients today" className={className}>
      <div className="flex flex-col gap-2.5">
        {departments.slice(0, rows).map((d) => (
          <div key={d.name} data-anim="row">
            <div className="mb-1 flex items-center justify-between text-2xs">
              <span className="font-medium">{d.name}</span>
              <span className="text-muted-foreground">{d.patients}</span>
            </div>
            <ProgressBar value={d.load} />
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function DoctorsPanel({ className }: { className?: string }) {
  return (
    <Panel title="Doctor availability" meta="Now" className={className}>
      <div className="flex flex-col gap-2.5">
        {doctors.map((d) => (
          <div key={d.name} data-anim="row" className="flex items-center gap-2.5">
            <Avatar name={d.name} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium">{d.name}</p>
              <p className="truncate text-2xs text-muted-foreground">{d.dept}</p>
            </div>
            <StatusPill tone={d.tone}>{d.status}</StatusPill>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function QueuePanel({ className }: { className?: string }) {
  return (
    <Panel title="Waiting queue" meta={`${queue.length} waiting`} className={className}>
      <div className="flex flex-col gap-2">
        {queue.map((q, i) => (
          <div
            key={q.token}
            data-anim="row"
            className={cn(
              "flex items-center gap-2.5 rounded-md border border-border px-2.5 py-2",
              i === 0 && "border-primary/40 bg-accent/60",
            )}
          >
            <span className="rounded-sm bg-card px-1.5 py-0.5 text-3xs font-bold text-primary-dark ring-1 ring-border">
              {q.token}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium">{q.patient}</p>
              <p className="truncate text-2xs text-muted-foreground">{q.doctor}</p>
            </div>
            <span className="text-2xs text-muted-foreground">{q.wait}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function PatientListPanel({
  className,
  rows = 7,
}: {
  className?: string | undefined;
  rows?: number;
}) {
  return (
    <Panel title="Patients" meta="Today's visits" className={className}>
      <div className="grid grid-cols-[1.5fr_0.6fr_1.2fr_auto] gap-x-3 text-2xs">
        {["Patient", "Age · Sex", "Department", "Status"].map((h) => (
          <span
            key={h}
            className="border-b border-border pb-1.5 text-3xs font-semibold tracking-wider text-muted-foreground uppercase"
          >
            {h}
          </span>
        ))}
        {patients.slice(0, rows).map((p, i) => (
          <div
            key={p.id}
            data-anim="row"
            className={cn(
              "col-span-4 -mx-2 grid grid-cols-subgrid items-center rounded-md border-b border-border px-2 py-2 last:border-b-0",
              i === 1 && "border-transparent bg-accent/60",
            )}
          >
            <span className="flex min-w-0 items-center gap-2">
              <Avatar name={p.name} className="size-5" />
              <span className="min-w-0">
                <span className="block truncate text-xs font-medium">{p.name}</span>
                <span className="block text-3xs text-muted-foreground">{p.id}</span>
              </span>
            </span>
            <span className="text-muted-foreground">{p.meta}</span>
            <span className="truncate text-muted-foreground">{p.dept}</span>
            <StatusPill tone={p.tone}>{p.status}</StatusPill>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function PatientProfilePanel({ className }: { className?: string }) {
  return (
    <Panel className={className}>
      <div className="flex items-center gap-3">
        <Avatar name="Rahul Verma" className="size-10 text-xs" />
        <div className="min-w-0">
          <p className="text-sm font-semibold">Rahul Verma</p>
          <p className="text-2xs text-muted-foreground">WL-10477 · 46 · Male</p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-2xs">
        {[
          ["Department", "Orthopedics"],
          ["Doctor", "Dr. R. Iyer"],
          ["Visit type", "Follow-up"],
          ["Last visit", "02 Nov"],
        ].map(([k, v]) => (
          <div key={k} data-anim="row" className="rounded-md bg-surface px-2.5 py-2">
            <p className="text-3xs text-muted-foreground">{k}</p>
            <p className="font-medium">{v}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 mb-2 text-xs font-semibold">Patient journey</p>
      <JourneyList />
    </Panel>
  );
}

export function JourneyList() {
  return (
    <ol className="flex flex-col">
      {journey.map((j, i) => (
        <li key={j.step} data-anim="row" className="flex gap-2.5">
          <span className="flex flex-col items-center">
            <span
              className={cn(
                "flex size-4 items-center justify-center rounded-full border",
                j.done
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-card",
              )}
            >
              {j.done ? <Check className="size-2.5" strokeWidth={3} /> : null}
            </span>
            {i < journey.length - 1 ? (
              <span className={cn("w-px flex-1", j.done ? "bg-primary/40" : "bg-border")} />
            ) : null}
          </span>
          <span className="pb-2.5">
            <span className="block text-xs leading-tight font-medium">{j.step}</span>
            <span className="block text-2xs text-muted-foreground">{j.detail}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

export function InvoicePanel({
  className,
  rows = 6,
}: {
  className?: string | undefined;
  rows?: number;
}) {
  return (
    <Panel title="Bills" meta="Today" className={className}>
      <div className="grid grid-cols-[0.8fr_1.2fr_1.5fr_0.7fr_auto] gap-x-3 text-2xs">
        {["Bill", "Patient", "Items", "Amount", "Status"].map((h) => (
          <span
            key={h}
            className="border-b border-border pb-1.5 text-3xs font-semibold tracking-wider text-muted-foreground uppercase"
          >
            {h}
          </span>
        ))}
        {invoices.slice(0, rows).map((inv) => (
          <div
            key={inv.no}
            data-anim="row"
            className="col-span-5 grid grid-cols-subgrid items-center border-b border-border py-2 last:border-b-0 last:pb-0"
          >
            <span className="font-medium text-muted-foreground">{inv.no}</span>
            <span className="truncate text-xs font-medium">{inv.patient}</span>
            <span className="truncate text-muted-foreground">{inv.items}</span>
            <span className="text-xs font-semibold">{inv.amount}</span>
            <StatusPill tone={inv.tone}>{inv.status}</StatusPill>
          </div>
        ))}
      </div>
    </Panel>
  );
}
