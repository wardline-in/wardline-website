import { useEffect, useRef, type ReactNode } from "react";

import { loadGsap, PARALLAX_DISTANCE, PARALLAX_QUERY, watchLayout } from "@/lib/motion";

/**
 * Drifts its contents a few pixels against the scroll for depth. Purely decorative: it runs only
 * while the screen is wide and the visitor accepts motion, and follows both as they change (a
 * resized window, a rotated tablet, the system motion setting). Everywhere else the contents sit
 * still with no leftover transform. `depth` scales the travel (1 = PARALLAX_DISTANCE); the parent
 * element is the scroll range.
 */
export function Parallax({
  depth = 1,
  className,
  children,
}: {
  depth?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const query = window.matchMedia(PARALLAX_QUERY);
    // `run` changes on every start and stop, so an import that resolves late can tell it is stale.
    let run = 0;
    let wanted = false;
    let stop: (() => void) | undefined;

    const disable = () => {
      run += 1;
      wanted = false;
      stop?.();
      stop = undefined;
    };

    const enable = () => {
      if (wanted) return; // already running, or its import is on the way
      wanted = true;
      run += 1;
      const mine = run;
      loadGsap()
        .then(({ gsap, ScrollTrigger }) => {
          if (mine !== run) return;
          const releaseLayout = watchLayout(ScrollTrigger);
          const tween = gsap.fromTo(
            el,
            { y: 0 },
            {
              y: -PARALLAX_DISTANCE * depth,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement ?? el,
                start: "clamp(top bottom)",
                end: "bottom top",
                scrub: true,
              },
            },
          );
          stop = () => {
            releaseLayout();
            tween.scrollTrigger?.kill();
            tween.kill();
            gsap.set(el, { clearProps: "transform" });
          };
        })
        .catch(() => {
          // Without GSAP the contents simply stay where they are; a later change may try again.
          if (mine === run) wanted = false;
        });
    };

    const sync = () => {
      if (query.matches) enable();
      else disable();
    };

    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      disable();
    };
  }, [depth]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
