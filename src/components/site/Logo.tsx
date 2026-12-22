import markAsset from "@/assets/wardline-mark-sm.png";
import { cn } from "@/lib/utils";

/**
 * The mark's own gradient, dark teal to aqua, for the "ardline" text. On light backgrounds it stops
 * short of the mark's lightest mint so the word stays readable. Also used by the product previews.
 */
export const wordmarkGradient =
  "bg-linear-to-r from-primary-dark via-primary to-wordmark-end bg-clip-text text-transparent";
const wordmarkGradientInverse =
  "bg-linear-to-r from-wordmark-inverse-start to-wordmark-inverse-end bg-clip-text text-transparent";

/**
 * Wardline lockup: the W+ mark stands in for the W, so the wordmark reads "ardline" beside it.
 * With `merge`, the full word shows first and its W folds into the mark, once per page load.
 * Screen readers hear "Wardline".
 */
export function Logo({
  className,
  inverse = false,
  merge = false,
}: {
  className?: string | undefined;
  inverse?: boolean;
  merge?: boolean;
}) {
  return (
    <span className={cn("inline-flex shrink-0 items-baseline", className)}>
      <img src={markAsset} alt="" width={160} height={105} className="h-6 w-auto" />
      <span
        aria-hidden="true"
        className={cn(
          "font-display text-[1.875rem] leading-none font-bold tracking-[-0.04em]",
          inverse ? wordmarkGradientInverse : wordmarkGradient,
        )}
      >
        {/* The gradient is clipped to the parent's own text, so the folding W takes its start colour. */}
        <span
          className={cn(
            "logo-w",
            merge && "logo-w-merge",
            inverse ? "text-wordmark-inverse-start" : "text-primary-dark",
          )}
        >
          W
        </span>
        ardline
      </span>
      <span className="sr-only">Wardline</span>
    </span>
  );
}
