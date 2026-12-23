import { useId, useRef, type CSSProperties, type ReactNode } from "react";
import {
  BarChart3,
  Bell,
  Building2,
  CalendarClock,
  LayoutDashboard,
  ReceiptIndianRupee,
  Search,
  Settings,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";

import markAsset from "@/assets/wardline-mark-sm.png";
import { wordmarkGradient } from "@/components/site/Logo";
import type { Tone } from "@/content/sample-data";
import { cn } from "@/lib/utils";

import { usePreviewMotion } from "./use-preview-motion";

/**
 * Frame for a product preview. Children are laid out at `base` virtual pixels wide and scaled
 * to the frame (see .ui-scale in styles.css). The preview is one labelled image for assistive
 * technology; its contents are decorative sample UI. Elements marked data-anim* play one entrance
 * timeline when the frame scrolls into view (see use-preview-motion.ts).
 */
export function PreviewFrame({
  base,
  compactBase,
  label,
  className,
  frameClassName,
  children,
}: {
  base: number;
  /** Virtual width used when the frame is narrow and the app sidebar is hidden. */
  compactBase?: number;
  label: string;
  className?: string | undefined;
  frameClassName?: string;
  children: ReactNode;
}) {
  const vars = {
    "--base": String(base),
    ...(compactBase ? { "--base-compact": String(compactBase) } : {}),
  } as CSSProperties;
  const scaleRef = useRef<HTMLDivElement>(null);
  const phase = usePreviewMotion(scaleRef);

  return (
    <figure className={className}>
      <div
        role="img"
        aria-label={label}
        className={cn(
          "@container overflow-hidden rounded-2xl border border-border bg-card shadow-preview",
          frameClassName,
        )}
      >
        <div
          ref={scaleRef}
          data-preview={phase}
          className="ui-scale select-none"
          style={vars}
          aria-hidden="true"
          // Sample patients and figures: keep them out of search and AI answers.
          data-nosnippet
        >
          {children}
        </div>
      </div>
    </figure>
  );
}

export type AppSection =
  "Overview" | "Patients" | "Appointments" | "Clinical" | "Billing" | "Departments" | "Reports";

const appNav: { label: AppSection; icon: LucideIcon }[] = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Patients", icon: Users },
  { label: "Appointments", icon: CalendarClock },
  { label: "Clinical", icon: Stethoscope },
  { label: "Billing", icon: ReceiptIndianRupee },
  { label: "Departments", icon: Building2 },
  { label: "Reports", icon: BarChart3 },
];

/** Application chrome: sidebar navigation, top bar with search, and a content area. */
export function AppShell({
  active,
  title,
  subtitle,
  action,
  children,
}: {
  active: AppSection;
  title: string;
  subtitle: string;
  action?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex bg-surface text-foreground">
      <aside
        data-anim="side"
        className="flex w-44 shrink-0 flex-col border-r border-border bg-card px-3 py-4 @max-[520px]:hidden"
      >
        {/* The site's lockup: the mark is the W of "Wardline". */}
        <div className="flex items-baseline px-2">
          <img
            src={markAsset}
            alt=""
            width={160}
            height={105}
            loading="lazy"
            decoding="async"
            className="h-4 w-auto"
          />
          <span
            className={cn(
              "font-display text-xl leading-none font-bold tracking-[-0.04em]",
              wordmarkGradient,
            )}
          >
            ardline
          </span>
        </div>
        <p className="mt-5 px-2 text-3xs font-semibold tracking-wider text-muted-foreground uppercase">
          Workspace
        </p>
        <nav className="mt-2 flex flex-col gap-0.5">
          {appNav.map(({ label, icon: Icon }) => (
            <span
              key={label}
              data-anim="nav"
              className={cn(
                "flex items-center gap-2 rounded-md px-2 py-1.5 text-xs font-medium",
                label === active ? "bg-accent text-primary-dark" : "text-muted-foreground",
              )}
            >
              <Icon className="size-3.5" />
              {label}
            </span>
          ))}
        </nav>
        <span className="mt-auto flex items-center gap-2 rounded-md px-2 py-1.5 text-xs font-medium text-muted-foreground">
          <Settings className="size-3.5" />
          Settings
        </span>
      </aside>

      <div className="min-w-0 flex-1">
        <div
          data-anim="top"
          className="flex items-center gap-3 border-b border-border bg-card px-5 py-2.5"
        >
          <div className="flex h-7 w-64 items-center gap-2 rounded-md border border-border bg-surface px-2.5 text-xs text-muted-foreground">
            <Search className="size-3.5" />
            Search patients, appointments, bills
          </div>
          <span className="ml-auto rounded-md border border-border px-2 py-1 text-2xs font-medium text-muted-foreground">
            City General Hospital
          </span>
          <Bell className="size-4 text-muted-foreground" />
          <Avatar name="Priya Shah" />
        </div>
        <div className="p-5">
          <div data-anim="head" className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="font-display text-lg font-bold tracking-tight">{title}</p>
              <p className="text-xs text-muted-foreground">{subtitle}</p>
            </div>
            {action ? (
              <span className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
                {action}
              </span>
            ) : null}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

export function Panel({
  title,
  meta,
  className,
  children,
}: {
  title?: string;
  meta?: string;
  className?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div data-anim="card" className={cn("rounded-lg border border-border bg-card p-4", className)}>
      {title ? (
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-xs font-semibold">{title}</p>
          {meta ? <p className="text-2xs text-muted-foreground">{meta}</p> : null}
        </div>
      ) : null}
      {children}
    </div>
  );
}

export function StatCard({
  label,
  value,
  note,
  icon: Icon,
}: {
  label: string;
  value: string;
  note: string;
  icon: LucideIcon;
}) {
  return (
    <div data-anim="card" className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <p className="text-2xs font-medium text-muted-foreground">{label}</p>
        <span className="flex size-6 items-center justify-center rounded-md bg-accent text-primary-dark">
          <Icon className="size-3.5" />
        </span>
      </div>
      <p data-count className="mt-2 font-display text-2xl font-bold tracking-tight tabular-nums">
        {value}
      </p>
      <p className="mt-0.5 text-2xs text-muted-foreground">{note}</p>
    </div>
  );
}

const toneClass: Record<Tone, string> = {
  primary: "bg-accent text-primary-dark",
  warning: "bg-warning/12 text-warning-dark",
  info: "bg-info/10 text-info-dark",
  destructive: "bg-destructive/10 text-destructive",
  muted: "bg-surface text-muted-foreground",
};

export function StatusPill({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-1.5 py-0.5 text-3xs font-semibold whitespace-nowrap",
        toneClass[tone],
      )}
    >
      {children}
    </span>
  );
}

export function Avatar({ name, className }: { name: string; className?: string }) {
  const initials = name
    .replace(/^Dr\.\s*/, "")
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .filter((c) => /[A-Za-z]/.test(c))
    .slice(-2)
    .join("")
    .toUpperCase();
  return (
    <span
      className={cn(
        "flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-3xs font-semibold text-primary-dark",
        className,
      )}
    >
      {initials}
    </span>
  );
}

export function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("block h-1.5 overflow-hidden rounded-full bg-surface", className)}>
      <span
        data-anim-fill
        className="block h-full rounded-full bg-primary"
        style={{ width: `${value}%` }}
      />
    </span>
  );
}

function toPoints(values: number[], lo: number, hi: number, width: number, height: number) {
  const pad = 8;
  const span = hi - lo || 1;
  const step = width / Math.max(values.length - 1, 1);
  return values.map((v, i) => {
    const x = (i * step).toFixed(1);
    const y = (height - pad - ((v - lo) / span) * (height - pad * 2)).toFixed(1);
    return `${x},${y}`;
  });
}

/** Line chart with a soft area for the primary series and a dashed comparison series. */
export function TrendChart({
  series,
  compare,
  labels,
  className,
}: {
  series: number[];
  compare?: number[];
  labels?: string[];
  className?: string | undefined;
}) {
  const W = 300;
  const H = 100;
  const all = compare ? [...series, ...compare] : series;
  const lo = Math.min(...all) * 0.85;
  const hi = Math.max(...all);
  const main = toPoints(series, lo, hi, W, H);
  const other = compare ? toPoints(compare, lo, hi, W, H) : null;
  const clipId = useId();

  return (
    <div className={className}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-full w-full">
        {[25, 50, 75].map((y) => (
          <line
            key={y}
            x1="0"
            x2={W}
            y1={y}
            y2={y}
            className="stroke-border"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <defs>
          <clipPath id={clipId}>
            <rect data-anim-clip data-w={W} x="0" y="0" width={W} height={H} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <polygon points={`0,${H} ${main.join(" ")} ${W},${H}`} className="fill-primary/10" />
          {other ? (
            <polyline
              points={other.join(" ")}
              fill="none"
              className="stroke-aqua"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
            />
          ) : null}
          <polyline
            points={main.join(" ")}
            fill="none"
            className="stroke-primary"
            strokeWidth="2"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </svg>
      {labels ? (
        <div className="mt-1.5 flex justify-between text-3xs text-muted-foreground">
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function BarChart({
  values,
  labels,
  className,
}: {
  values: number[];
  labels?: string[];
  className?: string | undefined;
}) {
  const max = Math.max(...values);
  return (
    <div className={cn("flex flex-col", className)}>
      <div className="flex min-h-0 flex-1 items-end gap-2">
        {values.map((v, i) => (
          <span
            key={i}
            data-anim-bar
            className={cn(
              "flex-1 rounded-t-sm",
              i === values.length - 1 ? "bg-primary" : "bg-aqua/60",
            )}
            style={{ height: `${(v / max) * 100}%` }}
          />
        ))}
      </div>
      {labels ? (
        <div className="mt-1.5 flex gap-2 text-3xs text-muted-foreground">
          {labels.map((l) => (
            <span key={l} className="flex-1 text-center">
              {l}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Donut showing one share of a whole. */
export function Donut({
  value,
  label,
  className,
}: {
  value: number;
  label: string;
  className?: string | undefined;
}) {
  const r = 40;
  const c = 2 * Math.PI * r;
  return (
    <div className={cn("relative", className)}>
      <svg viewBox="0 0 100 100" className="block size-full -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" className="stroke-surface" strokeWidth="12" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          data-anim-donut
          className="stroke-primary"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${((value / 100) * c).toFixed(1)} ${c.toFixed(1)}`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          data-count
          className="font-display text-lg font-bold tabular-nums"
        >{`${value}%`}</span>
        <span className="text-3xs text-muted-foreground">{label}</span>
      </div>
    </div>
  );
}
