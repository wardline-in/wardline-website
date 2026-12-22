import {
  Activity,
  CalendarClock,
  FileText,
  Stethoscope,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";

import {
  calendar,
  calendarTimes,
  collections,
  departments,
  encounters,
  reports,
  stats,
  visitsLastWeek,
  visitsThisWeek,
  vitals,
  weekdays,
  type Tone,
} from "@/content/sample-data";
import { cn } from "@/lib/utils";

import {
  AppShell,
  Avatar,
  BarChart,
  Donut,
  Panel,
  ProgressBar,
  StatCard,
  StatusPill,
  TrendChart,
} from "./kit";
import {
  ActivityPanel,
  DepartmentPanel,
  InvoicePanel,
  PatientListPanel,
  PatientProfilePanel,
  QueuePanel,
  SchedulePanel,
  VisitsPanel,
} from "./panels";

const statIcons: LucideIcon[] = [Users, CalendarClock, Stethoscope, UserRound];

export function StatRow() {
  return (
    <div className="grid grid-cols-4 gap-3 @max-[520px]:grid-cols-2">
      {stats.map((s, i) => (
        <StatCard key={s.label} {...s} icon={statIcons[i] ?? Activity} />
      ))}
    </div>
  );
}

/** Hospital overview: statistics, visits, schedule, patient activity, departments. */
export function OverviewScreen() {
  return (
    <AppShell
      active="Overview"
      title="Hospital overview"
      subtitle="Monday, 16 November · All departments"
    >
      <StatRow />
      <div className="mt-3 grid grid-cols-12 gap-3">
        <VisitsPanel className="col-span-7 @max-[520px]:col-span-12" />
        <SchedulePanel rows={4} className="col-span-5 @max-[520px]:col-span-12" />
        <ActivityPanel rows={4} className="col-span-8 @max-[520px]:col-span-12" />
        <DepartmentPanel rows={5} className="col-span-4 @max-[520px]:hidden" />
      </div>
    </AppShell>
  );
}

export function PatientsScreen() {
  return (
    <AppShell
      active="Patients"
      title="Patients"
      subtitle="Registration, profiles, and visit status"
      action="Register patient"
    >
      <div className="grid grid-cols-12 gap-3">
        <PatientListPanel className="col-span-8 @max-[520px]:col-span-12" />
        <PatientProfilePanel className="col-span-4 @max-[520px]:hidden" />
      </div>
    </AppShell>
  );
}

const slotTone: Record<Tone, string> = {
  primary: "border-primary/40 bg-accent text-primary-dark",
  warning: "border-warning/30 bg-warning/10 text-warning-dark",
  info: "border-info/30 bg-info/10 text-info-dark",
  destructive: "border-destructive/30 bg-destructive/10 text-destructive",
  muted: "border-border bg-surface text-foreground",
};

export function CalendarPanel({ className }: { className?: string }) {
  return (
    <Panel title="Schedule by doctor" meta="Today · 09:00 to 12:00" className={className}>
      <div className="grid grid-cols-[auto_repeat(4,minmax(0,1fr))] gap-x-2">
        <span />
        {calendar.map((c) => (
          <div key={c.doctor} data-anim="row" className="pb-2">
            <p className="truncate text-xs font-semibold">{c.doctor}</p>
            <p className="truncate text-3xs text-muted-foreground">{c.dept}</p>
          </div>
        ))}
        <div className="grid grid-rows-6 pr-1">
          {calendarTimes.map((t) => (
            <span
              key={t}
              className="h-9 border-t border-border pt-1 text-3xs text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
        {calendar.map((c) => (
          <div key={c.doctor} className="grid grid-rows-6">
            {calendarTimes.map((t, row) => {
              const slot = c.slots.find((s) => s.row === row);
              const covered = c.slots.some((s) => row > s.row && row < s.row + s.span);
              if (covered) return null;
              return (
                <div
                  key={t}
                  className="border-t border-border p-0.5"
                  style={{
                    gridRow: `span ${slot?.span ?? 1}`,
                    minHeight: "calc(var(--spacing) * 9)",
                  }}
                >
                  {slot ? (
                    <div
                      data-anim="pop"
                      className={cn(
                        "h-full rounded-sm border px-1.5 py-1 text-3xs font-medium",
                        slotTone[slot.tone],
                      )}
                    >
                      <span className="block truncate">{slot.patient}</span>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function AppointmentsScreen() {
  return (
    <AppShell
      active="Appointments"
      title="Appointments"
      subtitle="Schedules, availability, and the waiting queue"
      action="New appointment"
    >
      <div className="grid grid-cols-12 gap-3">
        <CalendarPanel className="col-span-8 @max-[520px]:col-span-12" />
        <QueuePanel className="col-span-4 self-start @max-[520px]:col-span-12" />
      </div>
    </AppShell>
  );
}

export function CaseSheetPanel({ className }: { className?: string }) {
  return (
    <Panel className={className}>
      <div className="flex items-center gap-3 border-b border-border pb-3">
        <Avatar name="Rahul Verma" className="size-9 text-xs" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">Rahul Verma</p>
          <p className="text-2xs text-muted-foreground">WL-10477 · 46 · Male · Follow-up</p>
        </div>
        <StatusPill tone="primary">In consultation</StatusPill>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {vitals.map((v) => (
          <div key={v.label} data-anim="row" className="rounded-md bg-surface px-2.5 py-2">
            <p className="text-3xs text-muted-foreground">{v.label}</p>
            <p className="text-sm font-semibold">
              {v.value} <span className="text-3xs font-normal text-muted-foreground">{v.unit}</span>
            </p>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div>
          <p className="mb-1.5 text-3xs font-semibold tracking-wider text-muted-foreground uppercase">
            Presenting complaint
          </p>
          <p className="rounded-md border border-border px-2.5 py-2 text-2xs leading-relaxed">
            Left knee pain on climbing stairs, improving since last visit. No swelling reported.
          </p>
        </div>
        <div>
          <p className="mb-1.5 text-3xs font-semibold tracking-wider text-muted-foreground uppercase">
            Examination notes
          </p>
          <p className="rounded-md border border-border px-2.5 py-2 text-2xs leading-relaxed">
            Range of movement improved. Mild tenderness on the medial side. Continue physiotherapy.
          </p>
        </div>
      </div>
      <p className="mt-3 mb-1.5 text-3xs font-semibold tracking-wider text-muted-foreground uppercase">
        Plan
      </p>
      <div className="flex flex-col gap-1.5 text-2xs">
        {[
          "Physiotherapy, 2 sessions a week",
          "Review in 3 weeks",
          "X-ray not required at this visit",
        ].map((p) => (
          <span
            key={p}
            data-anim="row"
            className="flex items-center gap-2 rounded-md border border-border px-2.5 py-1.5"
          >
            <span className="size-1.5 rounded-full bg-primary" />
            {p}
          </span>
        ))}
      </div>
    </Panel>
  );
}

export function EncounterPanel({ className }: { className?: string }) {
  return (
    <Panel title="Encounters" meta="History" className={className}>
      <div className="flex flex-col gap-2">
        {encounters.map((e, i) => (
          <div
            key={e.title}
            data-anim="row"
            className={cn(
              "rounded-md border border-border px-2.5 py-2",
              i === 0 && "border-primary/40 bg-accent/60",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-xs font-medium">{e.title}</p>
              <span className="text-3xs text-muted-foreground">{e.date}</span>
            </div>
            <p className="truncate text-2xs text-muted-foreground">{e.by}</p>
          </div>
        ))}
        <span className="mt-1 flex items-center gap-2 text-2xs font-medium text-primary-dark">
          <FileText className="size-3" /> Open full record
        </span>
      </div>
    </Panel>
  );
}

export function ClinicalScreen() {
  return (
    <AppShell
      active="Clinical"
      title="Case sheet"
      subtitle="Orthopedics · Dr. R. Iyer"
      action="Save encounter"
    >
      <div className="grid grid-cols-12 gap-3">
        <CaseSheetPanel className="col-span-8 @max-[520px]:col-span-12" />
        <EncounterPanel className="col-span-4 self-start @max-[520px]:hidden" />
      </div>
    </AppShell>
  );
}

export function CollectionsPanel({ className }: { className?: string }) {
  return (
    <Panel title="Collections" meta="Last 7 days" className={className}>
      <p data-count className="font-display text-2xl font-bold tracking-tight tabular-nums">
        ₹79,200
      </p>
      <p className="mb-3 text-2xs text-muted-foreground">Collected today</p>
      <BarChart values={collections} labels={weekdays} className="h-24" />
      <div className="mt-3 grid grid-cols-2 gap-2 text-2xs">
        <div className="rounded-md bg-surface px-2.5 py-2">
          <p className="text-3xs text-muted-foreground">Outstanding</p>
          <p data-count className="text-xs font-semibold tabular-nums">
            ₹18,450
          </p>
        </div>
        <div className="rounded-md bg-surface px-2.5 py-2">
          <p className="text-3xs text-muted-foreground">Bills today</p>
          <p data-count className="text-xs font-semibold tabular-nums">
            114
          </p>
        </div>
      </div>
    </Panel>
  );
}

export function BillingScreen() {
  return (
    <AppShell
      active="Billing"
      title="Billing"
      subtitle="Bills, payments, and outstanding balances"
      action="New bill"
    >
      <div className="grid grid-cols-12 gap-3">
        <InvoicePanel className="col-span-8 @max-[520px]:col-span-12" />
        <CollectionsPanel className="col-span-4 self-start @max-[520px]:hidden" />
      </div>
    </AppShell>
  );
}

export function DepartmentCards({
  className,
  count = 6,
}: {
  className?: string | undefined;
  count?: number;
}) {
  return (
    <div className={cn("grid grid-cols-3 gap-3 @max-[520px]:grid-cols-2", className)}>
      {departments.slice(0, count).map((d) => (
        <Panel key={d.name}>
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-xs font-semibold">{d.name}</p>
            <StatusPill tone={d.load > 75 ? "warning" : "primary"}>
              {d.load > 75 ? "Busy" : "Steady"}
            </StatusPill>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-2xs">
            <div>
              <p className="text-3xs text-muted-foreground">Patients today</p>
              <p data-count className="text-sm font-semibold tabular-nums">
                {d.patients}
              </p>
            </div>
            <div>
              <p className="text-3xs text-muted-foreground">Staff on duty</p>
              <p data-count className="text-sm font-semibold tabular-nums">
                {d.staff}
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-3xs text-muted-foreground">
            <span>Capacity in use</span>
            <span data-count className="tabular-nums">{`${d.load}%`}</span>
          </div>
          <ProgressBar value={d.load} className="mt-1" />
        </Panel>
      ))}
    </div>
  );
}

export function DepartmentsScreen() {
  return (
    <AppShell
      active="Departments"
      title="Departments"
      subtitle="Workload, staff on duty, and capacity"
    >
      <DepartmentCards />
    </AppShell>
  );
}

export function ReportListPanel({ className }: { className?: string }) {
  return (
    <Panel title="Management reports" meta="Saved" className={className}>
      <div className="flex flex-col divide-y divide-border">
        {reports.map((r) => (
          <div
            key={r.name}
            data-anim="row"
            className="flex items-center gap-2.5 py-2 first:pt-0 last:pb-0"
          >
            <span className="flex size-6 items-center justify-center rounded-md bg-accent text-primary-dark">
              <FileText className="size-3.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium">{r.name}</p>
              <p className="truncate text-2xs text-muted-foreground">{r.scope}</p>
            </div>
            <span className="text-2xs text-muted-foreground">{r.updated}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function ReportsScreen() {
  return (
    <AppShell
      active="Reports"
      title="Reports"
      subtitle="Operational dashboards and management reports"
      action="Export"
    >
      <div className="grid grid-cols-12 gap-3">
        <Panel
          title="Patient visits"
          meta="This week vs last week"
          className="col-span-8 @max-[520px]:col-span-12"
        >
          <TrendChart
            series={visitsThisWeek}
            compare={visitsLastWeek}
            labels={weekdays}
            className="[&>svg]:h-32"
          />
        </Panel>
        <Panel
          title="Appointment utilization"
          meta="Today"
          className="col-span-4 @max-[520px]:hidden"
        >
          <Donut value={86} label="of slots used" className="mx-auto size-32" />
        </Panel>
        <ReportListPanel className="col-span-7 @max-[520px]:col-span-12" />
        <Panel title="Collections" meta="Last 7 days" className="col-span-5 @max-[520px]:hidden">
          <BarChart values={collections} labels={weekdays} className="h-32" />
        </Panel>
      </div>
    </AppShell>
  );
}
