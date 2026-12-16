import { useEffect, useState, type RefObject } from "react";

import { loadGsap, prefersReducedMotion, stepsReached, watchLayout } from "@/lib/motion";

/**
 * How many workflow steps the visitor has scrolled through. The server render, reduced-motion
 * visitors and pages that never hydrate get `total`, so the diagram is complete without animation.
 * Progress only moves forward: scrolling back up never un-lights a step.
 */
export function useWorkflowProgress(ref: RefObject<HTMLElement | null>, total: number) {
  const [reached, setReached] = useState(total);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let cancelled = false;
    let trigger: { kill: () => void } | undefined;
    let releaseLayout: (() => void) | undefined;

    loadGsap()
      .then(({ ScrollTrigger }) => {
        if (cancelled) return;
        releaseLayout = watchLayout(ScrollTrigger);
        let furthest = 0;
        const apply = (progress: number) => {
          furthest = Math.max(furthest, stepsReached(progress, total));
          setReached(furthest);
        };
        const created = ScrollTrigger.create({
          trigger: el,
          start: "top 78%",
          end: "bottom 62%",
          onUpdate: (self) => apply(self.progress),
          onRefresh: (self) => apply(self.progress),
        });
        trigger = created;
        apply(created.progress);
      })
      .catch(() => {
        if (!cancelled) setReached(total);
      });

    return () => {
      cancelled = true;
      releaseLayout?.();
      trigger?.kill();
    };
  }, [ref, total]);

  return reached;
}
