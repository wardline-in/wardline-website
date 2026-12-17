import markAsset from "@/assets/wardline-mark-sm.png.asset.json";
import { cn } from "@/lib/utils";

/** Wardline W+ mark with the Wardline wordmark. The mark is decorative; the wordmark carries the name. */
export function Logo({
  className,
  inverse = false,
}: {
  className?: string | undefined;
  inverse?: boolean;
}) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2.5", className)}>
      <img src={markAsset.url} alt="" width={160} height={105} className="h-7 w-auto" />
      <span
        className={cn(
          "font-display text-[1.375rem] leading-none font-bold tracking-[-0.04em]",
          inverse ? "text-ink-foreground" : "text-foreground",
        )}
      >
        Wardline
      </span>
    </span>
  );
}
