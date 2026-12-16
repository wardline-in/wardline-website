import { workflowSteps } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * The six steps of a visit as a compact connected strip, with the steps one module or team covers
 * highlighted. Static: the full animated journey is `WorkflowDiagram`.
 */
export function WorkflowStrip({
  active,
  label,
  className,
}: {
  /** Indexes into `workflowSteps`. */
  active: number[];
  /** Accessible name, e.g. "Where Patient Management fits in a visit". */
  label: string;
  className?: string | undefined;
}) {
  return (
    <ol
      aria-label={label}
      className={cn(
        "relative grid grid-cols-3 gap-2 sm:grid-cols-6 sm:before:absolute sm:before:inset-x-4 sm:before:top-1/2 sm:before:h-px sm:before:bg-border",
        className,
      )}
    >
      {workflowSteps.map(({ title, icon: Icon }, i) => {
        const on = active.includes(i);
        return (
          <li
            key={title}
            className={cn(
              "relative flex min-w-0 flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center",
              on
                ? "border-primary/40 bg-accent text-primary-dark"
                : "border-border bg-card text-muted-foreground",
            )}
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            <span className="text-[0.6875rem] leading-tight font-semibold text-balance">
              {title}
            </span>
            {on ? <span className="sr-only">(covered here)</span> : null}
          </li>
        );
      })}
    </ol>
  );
}
