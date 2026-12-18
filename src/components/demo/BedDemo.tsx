import { useReducer } from "react";
import {
  ArrowRight,
  Check,
  History,
  RotateCcw,
  Stethoscope,
  Undo2,
  UserRound,
  Users,
  X,
} from "lucide-react";

import { Render3D } from "@/components/site/Render3D";
import { Button } from "@/components/ui/button";
import { rosters, shifts, wards, type Bed, type BedStatus } from "@/content/bed-demo-data";
import { bedVisuals, visuals, wardVisuals, type Visual } from "@/content/visuals";
import {
  bedDemoReducer,
  guides,
  guideTarget,
  initialState,
  nextAction,
  selectedBed,
  statusLabel,
  statusOrder,
  wardSummary,
  type GuideId,
  type LogEntry,
} from "@/lib/bed-demo";
import { cn } from "@/lib/utils";

/** Bed tiles by status. Discharging uses a lighter, warmer amber than a tint of `warning`, which reads khaki. */
const tileTone: Record<BedStatus, string> = {
  occupied: "border-ink/35 bg-accent",
  discharging: "border-[oklch(0.84_0.1_75)] bg-[oklch(0.97_0.04_80)]",
  cleaning: "border-info/40 bg-info/15",
  available: "border-dashed border-input bg-card",
};

/** The selected bed keeps its status colour and gains a dark-green outline, a lift and an aqua ring. */
const selectedTile =
  "-translate-y-0.5 border-2 border-solid border-ink p-[0.6875rem] shadow-float ring-2 ring-aqua ring-offset-2 ring-offset-surface motion-reduce:translate-y-0";

const dotTone: Record<BedStatus, string> = {
  occupied: "bg-ink",
  discharging: "bg-warning",
  cleaning: "bg-info",
  available: "bg-muted-foreground/40",
};

const focusRing =
  "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-hidden";

function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  hint,
  images,
}: {
  label: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  hint?: T | undefined;
  /** A small render shown before each option's label. */
  images?: Record<T, Visual> | undefined;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "gap-1 rounded-lg border border-border bg-surface p-1",
        // With images, phones get one column per option so every option stays on screen.
        images ? "grid grid-cols-3 sm:flex sm:w-max" : "flex w-max",
      )}
    >
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={o.id === value}
          onClick={() => onChange(o.id)}
          className={cn(
            "inline-flex min-h-9 items-center gap-1.5 rounded-md px-3 text-sm font-semibold whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground",
            images &&
              "flex-col px-1.5 py-1.5 text-center text-xs leading-tight whitespace-normal sm:flex-row sm:py-0 sm:pr-3 sm:text-left sm:text-sm sm:whitespace-nowrap",
            focusRing,
            o.id === value && "bg-card text-primary-dark shadow-card",
            o.id === hint && o.id !== value && "text-primary-dark ring-2 ring-primary/50",
          )}
        >
          {images ? (
            <Render3D
              visual={images[o.id]}
              sizes="28px"
              decorative
              className={cn(
                "size-7 object-contain transition-[opacity,filter] duration-(--dur-micro)",
                o.id !== value && "opacity-70 grayscale-[35%]",
              )}
            />
          ) : null}
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Counter({
  label,
  value,
  note,
  live,
  status,
}: {
  label: string;
  /** Shows the matching bed-status dot beside the label. */
  status?: BedStatus;
  value: string;
  note: string;
  /** Animate the number when it changes; off until the visitor's first move. */
  live: boolean;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        {status ? (
          <span className={cn("size-2 rounded-full", dotTone[status])} aria-hidden="true" />
        ) : null}
        {label}
      </p>
      <p className="mt-1 overflow-hidden font-display text-2xl font-bold tracking-tight tabular-nums">
        <span key={live ? value : undefined} className={cn("block", live && "animate-fade-swap")}>
          {value}
        </span>
      </p>
      <p className="mt-0.5 text-xs text-muted-foreground">{note}</p>
    </div>
  );
}

function BedTile({
  bed,
  selected,
  changed,
  hinted,
  flashKey,
  onSelect,
}: {
  bed: Bed;
  selected: boolean;
  changed: boolean;
  hinted: boolean;
  /** Changes with every move, so a changed bed's flash replays. */
  flashKey: number;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={`Bed ${bed.id}, ${statusLabel[bed.status]}${bed.patient ? `, ${bed.patient}` : ""}`}
      onClick={onSelect}
      className={cn(
        "relative flex min-h-20 flex-col rounded-xl border p-3 text-left transition-[border-color,background-color,box-shadow,translate] duration-(--dur-standard) hover:shadow-float motion-reduce:transition-none",
        focusRing,
        tileTone[bed.status],
        selected && selectedTile,
        hinted && !selected && "ring-2 ring-primary/50 motion-safe:animate-pulse",
      )}
    >
      <span className="flex items-start justify-between gap-1">
        <span className="flex items-center gap-1.5 pt-0.5 font-display text-sm font-bold">
          {bed.id}
          <span className={cn("size-2 rounded-full", dotTone[bed.status])} aria-hidden="true" />
        </span>
        <Render3D
          key={changed ? bed.status : undefined}
          visual={bedVisuals[bed.status]}
          sizes="48px"
          decorative
          className={cn(
            "-mt-1.5 -mr-1.5 size-12 object-contain drop-shadow-[0_4px_6px_oklch(0.319_0.051_182.9/16%)]",
            changed && "animate-fade-swap",
          )}
        />
      </span>
      <span className="mt-auto text-xs font-semibold">{statusLabel[bed.status]}</span>
      <span className="truncate text-xs text-muted-foreground">{bed.patient ?? "No patient"}</span>
      {changed ? (
        <span
          key={flashKey}
          aria-hidden="true"
          className="bed-flash pointer-events-none absolute -inset-px rounded-xl border-2 border-primary opacity-0"
        />
      ) : null}
    </button>
  );
}

/** Hands-on bed management demo. Everything runs in the page on sample data; nothing is saved. */
export function BedDemo() {
  const [state, dispatch] = useReducer(bedDemoReducer, undefined, initialState);
  const summary = wardSummary(state.beds, state.ward);
  const changedBed = state.undid?.bedId ?? state.last?.bedId;
  const live = state.moves > 0;
  const moveNote = state.undid
    ? `Undone. Bed ${state.undid.bedId} is back to ${statusLabel[state.undid.status]}.`
    : state.last
      ? `Bed ${state.last.bedId}: ${statusLabel[state.last.from]} to ${statusLabel[state.last.to]}.`
      : "";
  const ward = wards.find((w) => w.id === state.ward);
  const shift = shifts.find((s) => s.id === state.shift);
  const roster = rosters[state.ward][state.shift];
  const waiting = state.incoming[state.ward];
  const bed = selectedBed(state);
  const target = guideTarget(state);
  const guide = state.guide ? guides[state.guide.id] : null;
  const guideDone =
    guide !== null && state.guide !== null && state.guide.step >= guide.steps.length;
  const action = bed ? nextAction[bed.status] : null;
  const blocked = bed?.status === "available" && waiting.length === 0;
  const actionHinted =
    state.guide !== null &&
    !guideDone &&
    bed !== undefined &&
    state.guide.step > (state.guide.id === "admit" ? 1 : 0);

  return (
    <div className="rounded-2xl border border-border bg-card shadow-preview">
      <div className="flex flex-col gap-4 border-b border-border p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="py-1">
          <Segmented
            label="Ward"
            options={wards}
            value={state.ward}
            onChange={(id) => dispatch({ type: "ward", ward: id })}
            images={wardVisuals}
            hint={state.guide?.id === "admit" && state.guide.step === 0 ? "emergency" : undefined}
          />
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Segmented
            label="Shift"
            options={shifts}
            value={state.shift}
            onChange={(id) => dispatch({ type: "shift", shift: id })}
          />
          <div className="ml-auto flex items-center">
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground"
              disabled={state.history.length === 0}
              onClick={() => dispatch({ type: "undo" })}
            >
              <Undo2 aria-hidden="true" /> Undo
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground"
              onClick={() => dispatch({ type: "reset" })}
            >
              <RotateCcw aria-hidden="true" /> Reset
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-5 bg-surface p-4 sm:p-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            <Counter
              live={live}
              label="Occupancy"
              value={`${summary.occupancy}%`}
              note={`${summary.patients} of ${summary.total} beds`}
            />
            <Counter
              live={live}
              label="Awaiting cleaning"
              status="cleaning"
              value={String(summary.cleaning)}
              note="Beds being sanitized"
            />
            <Counter
              live={live}
              label="Available"
              status="available"
              value={String(summary.available)}
              note="Ready for admission"
            />
            <Counter
              live={live}
              label="Incoming"
              value={String(waiting.length)}
              note="Patients waiting for a bed"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <h3 className="flex items-center gap-2.5 text-base font-bold">
              <Render3D
                key={state.ward}
                visual={wardVisuals[state.ward]}
                sizes="56px"
                decorative
                className="-my-2 size-14 object-contain animate-fade-swap"
              />
              {ward?.label} beds
            </h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              {statusOrder.map((s) => (
                <li key={s} className="flex items-center gap-1.5">
                  <span className={cn("size-2.5 rounded-full", dotTone[s])} aria-hidden="true" />
                  {statusLabel[s]}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {state.beds
              .filter((b) => b.ward === state.ward)
              .map((b) => (
                <BedTile
                  key={b.id}
                  bed={b}
                  selected={b.id === state.selected}
                  changed={b.id === changedBed}
                  flashKey={state.moves}
                  hinted={target?.ward === b.ward && target.status === b.status}
                  onSelect={() => dispatch({ type: "select", bedId: b.id })}
                />
              ))}
          </div>

          {bed && action ? (
            // Phones and tablets: the bed panel sits below the grid, so keep its next step in reach.
            <div className="sticky bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-10 mt-3 flex items-center gap-3 rounded-xl border border-border bg-card p-2.5 pl-3 shadow-float animate-fade-swap lg:hidden">
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-sm font-bold whitespace-nowrap">
                  Bed {bed.id}
                  <span
                    className={cn("size-2 rounded-full", dotTone[bed.status])}
                    aria-hidden="true"
                  />
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {statusLabel[bed.status]} · {bed.patient ?? "No patient"}
                </p>
              </div>
              <Button
                size="sm"
                className={cn(
                  "shrink-0",
                  actionHinted && !blocked && "ring-2 ring-primary/40 ring-offset-2",
                )}
                disabled={blocked}
                onClick={() => dispatch({ type: "advance", bedId: bed.id })}
              >
                {blocked ? "No incoming patients" : action.label}
                {blocked ? null : <ArrowRight aria-hidden="true" />}
              </Button>
            </div>
          ) : null}

          <div className="mt-5 grid gap-3 rounded-xl border border-border bg-card p-4 text-sm sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <Users className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-xs text-muted-foreground">
                  {shift?.label} shift · {shift?.hours}
                </p>
                <p className="font-semibold">
                  {roster.nurses} nurses ·{" "}
                  {summary.patients
                    ? `1 to ${(summary.patients / roster.nurses).toFixed(1).replace(/\.0$/, "")} patients`
                    : "no patients"}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <UserRound className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-xs text-muted-foreground">Charge nurse</p>
                <p className="font-semibold">{roster.chargeNurse}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Stethoscope className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-xs text-muted-foreground">Consultant on call</p>
                <p className="font-semibold">{roster.consultant}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-xl border border-border bg-card p-4">
            {bed && action ? (
              <>
                <div className="flex items-center gap-3">
                  <span className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-linear-to-b from-accent to-surface">
                    <Render3D
                      key={bed.status}
                      visual={bedVisuals[bed.status]}
                      sizes="56px"
                      decorative
                      className="size-14 object-contain animate-fade-swap"
                    />
                  </span>
                  <h3 className="text-base font-bold">Bed {bed.id}</h3>
                  <span className="ml-auto flex items-center gap-1.5 text-xs font-semibold">
                    <span
                      className={cn("size-2 rounded-full", dotTone[bed.status])}
                      aria-hidden="true"
                    />
                    {statusLabel[bed.status]}
                  </span>
                </div>
                <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-sm">
                  <dt className="text-muted-foreground">Patient</dt>
                  <dd className="truncate font-medium">{bed.patient ?? "None"}</dd>
                  <dt className="text-muted-foreground">Doctor</dt>
                  <dd className="truncate font-medium">{bed.doctor ?? "Not assigned"}</dd>
                  <dt className="text-muted-foreground">Admitted</dt>
                  <dd className="truncate font-medium">{bed.admitted ?? "Not applicable"}</dd>
                </dl>
                <ol className="mt-4 flex gap-1" aria-label="Bed status steps">
                  {statusOrder.map((s) => (
                    <li
                      key={s}
                      aria-current={s === bed.status ? "step" : undefined}
                      className={cn(
                        "flex-1 border-t-2 pt-1.5 text-[0.6875rem] font-medium",
                        s === bed.status
                          ? "border-primary text-primary-dark"
                          : "border-border text-muted-foreground",
                      )}
                    >
                      {statusLabel[s]}
                    </li>
                  ))}
                </ol>
                <Button
                  className={cn(
                    "mt-4 w-full",
                    actionHinted && !blocked && "ring-2 ring-primary/40 ring-offset-2",
                  )}
                  disabled={blocked}
                  onClick={() => dispatch({ type: "advance", bedId: bed.id })}
                >
                  {blocked ? "No incoming patients" : action.label}
                  {blocked ? null : <ArrowRight aria-hidden="true" />}
                </Button>
                {bed.status === "available" && waiting[0] ? (
                  <p className="mt-2 text-xs text-muted-foreground">
                    Next: {waiting[0].name}, from {waiting[0].from}.
                  </p>
                ) : null}
              </>
            ) : (
              <div className="flex flex-col items-center py-6 text-center">
                <Render3D
                  visual={bedVisuals.available}
                  sizes="80px"
                  decorative
                  className="size-20 object-contain"
                />
                <p className="mt-1 text-sm font-semibold">Select a bed</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Pick any bed to see who is in it and move it to its next step.
                </p>
              </div>
            )}
            {/* Always rendered so screen readers hear each move; takes no space until there is one. */}
            <p
              role="status"
              className={cn(
                "text-xs text-muted-foreground",
                moveNote ? "mt-3 border-t border-border pt-3" : "sr-only",
              )}
            >
              {moveNote}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            {guide && state.guide ? (
              <>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold">{guide.title}</h3>
                  <button
                    type="button"
                    aria-label="Close walkthrough"
                    onClick={() => dispatch({ type: "endGuide" })}
                    className={cn(
                      "-m-1.5 rounded-md p-1.5 text-muted-foreground hover:text-foreground",
                      focusRing,
                    )}
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{guide.summary}</p>
                <ol className="mt-4 flex flex-col gap-2.5">
                  {guide.steps.map((step, i) => {
                    const done = i < (state.guide?.step ?? 0);
                    const current = i === state.guide?.step;
                    return (
                      <li
                        key={step.label}
                        aria-current={current ? "step" : undefined}
                        className={cn(
                          "flex items-center gap-2.5 text-sm",
                          current ? "font-semibold" : "text-muted-foreground",
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-5 shrink-0 items-center justify-center rounded-full border text-[0.6875rem] font-semibold",
                            done && "border-primary bg-primary text-primary-foreground",
                            current && "border-primary text-primary-dark",
                          )}
                        >
                          {done ? <Check className="size-3" aria-label="Done" /> : i + 1}
                        </span>
                        {step.label}
                      </li>
                    );
                  })}
                </ol>
                {guideDone ? (
                  <p className="mt-4 rounded-lg bg-accent px-3 py-2 text-sm font-medium text-primary-dark">
                    Done. The counters above updated as you worked.
                  </p>
                ) : null}
              </>
            ) : (
              <>
                <h3 className="flex items-center gap-2 text-base font-bold">
                  <Render3D
                    visual={visuals.stepDocumentation}
                    sizes="32px"
                    decorative
                    className="size-8 object-contain"
                  />
                  Try a workflow
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">Three clicks, start to finish.</p>
                <div className="mt-3 flex flex-col gap-2">
                  {(Object.keys(guides) as GuideId[]).map((id) => (
                    <Button
                      key={id}
                      variant="outline"
                      className="h-auto min-h-10 justify-between py-2 text-left whitespace-normal"
                      onClick={() => dispatch({ type: "guide", id })}
                    >
                      {guides[id].title}
                      <ArrowRight aria-hidden="true" />
                    </Button>
                  ))}
                </div>
              </>
            )}
          </div>

          <ActivityLog entries={state.log} />
        </div>
      </div>
    </div>
  );
}

const wardLabel = Object.fromEntries(wards.map((w) => [w.id, w.label]));

function describeMove(e: LogEntry) {
  switch (e.to) {
    case "discharging":
      return `${e.patient ?? "Patient"} marked for discharge`;
    case "cleaning":
      return `Bed ${e.bedId} sent for cleaning`;
    case "available":
      return `Bed ${e.bedId} ready for the next patient`;
    case "occupied":
      return `${e.patient ?? "Patient"} admitted to ${e.bedId}`;
  }
}

/** The latest bed moves, newest first. New entries slide in; the list is not announced again. */
function ActivityLog({ entries }: { entries: LogEntry[] }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <h3 className="flex items-center gap-2 text-base font-bold">
        <History className="size-4 text-primary" aria-hidden="true" /> Activity
      </h3>
      {entries.length === 0 ? (
        <p className="mt-1 text-sm text-muted-foreground">Changes you make appear here.</p>
      ) : (
        <ol className="mt-3 flex flex-col gap-2.5">
          {entries.map((e, i) => (
            <li
              key={e.id}
              className={cn(
                "flex items-start gap-2.5 text-sm animate-fade-swap",
                i > 0 && "text-muted-foreground",
              )}
            >
              <span
                className={cn("mt-1.5 size-2 shrink-0 rounded-full", dotTone[e.to])}
                aria-hidden="true"
              />
              <span className="min-w-0">
                <span className={cn("block", i === 0 && "font-medium")}>{describeMove(e)}</span>
                <span className="block text-xs text-muted-foreground">
                  {wardLabel[e.ward]} · {statusLabel[e.from]} to {statusLabel[e.to]}
                </span>
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
