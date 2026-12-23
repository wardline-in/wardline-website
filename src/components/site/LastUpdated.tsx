import { formatDate } from "@/lib/dates";
import { cn } from "@/lib/utils";

/** Visible revision date. `date` comes from `lastUpdated` (or a legal document's `lastEdited`). */
export function LastUpdated({ date, className }: { date: string; className?: string }) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)}>
      Last updated <time dateTime={date}>{formatDate(date)}</time>
    </p>
  );
}
