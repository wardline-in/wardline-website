import { useEffect, useRef, type ReactNode } from "react";

import { loadGsap, PARALLAX_DISTANCE, PARALLAX_QUERY, watchLayout } from "@/lib/motion";

/**
 * Drifts its contents a few pixels against the scroll for depth. Purely decorative: it only runs
 * on wide screens for visitors who accept motion, and the contents sit still everywhere else.
 * `depth` scales the travel (1 = PARALLAX_DISTANCE); the parent element is the scroll range.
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
    if (!el || !window.matchMedia(PARALLAX_QUERY).matches) return;

    let cancelled = false;
    let stop: (() => void) | undefined;

    loadGsap()
      .then(({ gsap, ScrollTrigger }) => {
        if (cancelled) return;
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
        // Without GSAP the contents simply stay where they are.
      });

    return () => {
      cancelled = true;
      stop?.();
    };
  }, [depth]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
