import type { Visual } from "@/content/visuals";
import { cn } from "@/lib/utils";

/**
 * One 3D render. Dimensions are always reserved, so nothing shifts while it loads. Every render
 * loads lazily, so one that is hidden at the current screen width is never downloaded, and one in
 * the first screen still loads at once. `priority` is for the single render that is a page's main
 * visual at every width: it loads eagerly, at high priority.
 * `decorative` hides the render from assistive technology; otherwise its own alt text is used.
 */
export function Render3D({
  visual,
  sizes,
  className,
  decorative = false,
  priority = false,
}: {
  visual: Visual;
  /** Displayed width as a CSS `sizes` value, e.g. "96px" or "(min-width: 1024px) 480px, 90vw". */
  sizes: string;
  className?: string;
  decorative?: boolean;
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
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      draggable={false}
      className={cn("h-auto max-w-full select-none", className)}
    />
  );
}
