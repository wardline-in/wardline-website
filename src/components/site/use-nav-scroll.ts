import { useEffect, useState, type RefObject } from "react";

/** Below this many pixels from the top the header is never hidden. */
const HIDE_AFTER = 120;
/** Scroll movement smaller than this is ignored, so a trackpad's jitter does not flicker the bar. */
const JITTER = 4;

/**
 * Header scroll state: `atTop` while the page sits at its top, `hidden` while the visitor scrolls
 * down (never for visitors who prefer reduced motion). Also writes reading progress (0 to 1) into
 * `progressRef` as a horizontal scale, without re-rendering.
 */
export function useNavScroll(progressRef: RefObject<HTMLElement | null>) {
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let last = window.scrollY;
    let frame = 0;

    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressRef.current?.style.setProperty("transform", `scaleX(${progress})`);
      setAtTop(y <= 8);
      if (reduce.matches || y < HIDE_AFTER) setHidden(false);
      else if (y > last + JITTER) setHidden(true);
      else if (y < last - JITTER) setHidden(false);
      if (Math.abs(y - last) > JITTER) last = y;
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [progressRef]);

  return { atTop, hidden };
}
