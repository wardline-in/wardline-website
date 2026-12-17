import { useEffect, useRef, type CSSProperties, type RefObject } from "react";

import type { Visual } from "@/content/visuals";
import { cn } from "@/lib/utils";

type Render3DProps = {
  visual: Visual;
  /** Displayed width as a CSS `sizes` value, e.g. "96px" or "(min-width: 1024px) 480px, 90vw". */
  sizes: string;
  className?: string | undefined;
  decorative?: boolean;
  priority?: boolean;
  /**
   * Shows the render as a page's feature visual: on a contact shadow and a soft glow, floating, and
   * leaning toward the pointer while it moves over the surrounding section.
   */
  stage?: boolean;
  /** Seconds to offset this stage's float, so neighbouring stages do not move in step. */
  stageDelay?: number;
};

/**
 * One 3D render. Dimensions are always reserved, so nothing shifts while it loads. Every render
 * loads lazily, so one that is hidden at the current screen width is never downloaded, and one in
 * the first screen still loads at once. `priority` is for the single render that is a page's main
 * visual at every width: it loads eagerly, at high priority.
 * `decorative` hides the render from assistive technology; otherwise its own alt text is used.
 */
export function Render3D({ stage = false, stageDelay = 0, className, ...image }: Render3DProps) {
  if (stage) return <RenderStage {...image} className={className} delay={stageDelay} />;
  return <RenderImage {...image} className={cn("h-auto max-w-full select-none", className)} />;
}

function RenderImage({
  visual,
  sizes,
  className,
  decorative = false,
  priority = false,
}: Omit<Render3DProps, "stage" | "stageDelay">) {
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
      className={className}
    />
  );
}

function RenderStage({
  className,
  delay,
  ...image
}: Omit<Render3DProps, "stage" | "stageDelay"> & { delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  usePointerTilt(ref);
  const style = {
    "--stage-delay": `${-delay}s`,
    "--stage-mask": `url("${image.visual.src}")`,
  } as CSSProperties;

  return (
    <div ref={ref} className={cn("render-stage", className)} style={style}>
      <span aria-hidden="true" className="render-stage-glow" />
      <span aria-hidden="true" className="render-stage-shadow" />
      <div className="render-stage-float">
        <div className="render-stage-tilt">
          <RenderImage {...image} className="block h-auto w-full max-w-full select-none" />
          <span aria-hidden="true" className="render-stage-sheen" />
        </div>
      </div>
    </div>
  );
}

/** Pointer tilt runs only with a fine pointer that can hover, for visitors who accept motion. */
const TILT_QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * Sets --tilt-x and --tilt-y (-1 to 1) on the stage from the pointer's position over the stage's
 * section, and --tilt-on while the pointer is there. Follows the media query as it changes.
 */
function usePointerTilt(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = ref.current;
    const area = el?.closest("section") ?? el?.parentElement;
    if (!el || !area) return;

    const query = window.matchMedia(TILT_QUERY);
    let frame = 0;

    const reset = () => {
      cancelAnimationFrame(frame);
      el.style.setProperty("--tilt-x", "0");
      el.style.setProperty("--tilt-y", "0");
      el.style.setProperty("--tilt-on", "0");
    };

    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = el.getBoundingClientRect();
        const reach = Math.max(box.width, 320);
        const x = (event.clientX - (box.left + box.width / 2)) / reach;
        const y = (event.clientY - (box.top + box.height / 2)) / reach;
        el.style.setProperty("--tilt-x", clamp(x).toFixed(3));
        el.style.setProperty("--tilt-y", clamp(y).toFixed(3));
        el.style.setProperty("--tilt-on", "1");
      });
    };

    const attach = () => {
      area.addEventListener("pointermove", onMove);
      area.addEventListener("pointerleave", reset);
    };
    const detach = () => {
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", reset);
      reset();
    };
    const sync = () => (query.matches ? attach() : detach());

    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      detach();
    };
  }, [ref]);
}

function clamp(value: number) {
  return Math.max(-1, Math.min(1, value));
}
