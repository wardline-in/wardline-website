import type { Visual } from "@/content/visuals";
import { cn } from "@/lib/utils";

/**
 * One 3D render. Dimensions are always reserved, so nothing shifts while it loads. Renders load
 * lazily unless they sit in the first screen (`eager`); `priority` marks the page's main image.
 * `decorative` hides the render from assistive technology; otherwise its own alt text is used.
 */
export function Render3D({
  visual,
  sizes,
  className,
  decorative = false,
  eager = false,
  priority = false,
}: {
  visual: Visual;
  /** Displayed width as a CSS `sizes` value, e.g. "96px" or "(min-width: 1024px) 480px, 90vw". */
  sizes: string;
  className?: string;
  decorative?: boolean;
  eager?: boolean;
  priority?: boolean;
}) {
  return (
    <img
      src={visual.src}
      srcSet={`${visual.src} ${visual.width}w, ${visual.src2x} ${visual.width2x}w`}
      sizes={sizes}
      width={visual.width}
      height={visual.height}
      alt={decorative ? "" : visual.alt}
      aria-hidden={decorative ? true : undefined}
      loading={eager || priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      draggable={false}
      className={cn("h-auto max-w-full select-none", className)}
    />
  );
}
