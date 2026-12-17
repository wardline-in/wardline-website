/**
 * Shared motion tokens and presets. Every animation on the site takes its timing from here
 * (the CSS twins are the --dur-* and --ease-out variables in styles.css).
 */
import type { Transition, Variants } from "motion/react";

/** Seconds. Micro-interactions, standard transitions, section reveals. */
export const DURATION = { micro: 0.18, standard: 0.3, reveal: 0.6 } as const;
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
/** GSAP names for the same curves. */
export const GSAP_EASE = { out: "power3.out", inOut: "power2.inOut" } as const;
export const STAGGER = 0.08;
export const REVEAL_OFFSET = 16;
/** Pixels a depth-1 `Parallax` layer travels while its section crosses the screen. */
export const PARALLAX_DISTANCE = 56;
/** Parallax runs only on wide screens, for visitors who accept motion. */
export const PARALLAX_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

const revealTransition: Transition = { duration: DURATION.reveal, ease: EASE_OUT };

/**
 * Scroll reveal states. "idle" is what the server renders (visible); "pending" hides instantly;
 * "shown" animates in. `custom` is a delay in seconds.
 */
export const revealVariants: Variants = {
  idle: { opacity: 1, y: 0 },
  pending: { opacity: 0, y: REVEAL_OFFSET, transition: { duration: 0 } },
  shown: (delay: number = 0) => ({ opacity: 1, y: 0, transition: { ...revealTransition, delay } }),
};

/** Parent of a staggered group: holds no styles, only orchestrates its RevealItem children. */
export const revealGroupVariants: Variants = {
  idle: {},
  pending: {},
  shown: (delay: number = 0) => ({
    transition: { staggerChildren: STAGGER, delayChildren: delay },
  }),
};

/** Content swapped in place (tabs): a quick staggered rise. */
export const swapGroupVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};
export const swapItemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION.standard + 0.05, ease: EASE_OUT } },
};

/** The preview of a swapped tab slides in from the side the visitor moved towards (`custom`: 1 or -1). */
export const swapPreviewVariants: Variants = {
  hidden: (direction: number = 1) => ({ opacity: 0, x: direction * 28 }),
  visible: { opacity: 1, x: 0, transition: { duration: DURATION.reveal - 0.1, ease: EASE_OUT } },
};

/** Moving highlight behind the active tab. */
export const tabIndicatorTransition: Transition = { duration: DURATION.standard, ease: EASE_OUT };

/** Page enter on client navigation. */
export const pageEnter = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: DURATION.standard + 0.02, ease: EASE_OUT } satisfies Transition,
} as const;

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

type GsapBundle = {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
};
let gsapBundle: Promise<GsapBundle> | undefined;

/**
 * Loads GSAP and ScrollTrigger in the browser only, once. Call it from an effect, never during
 * render: the dynamic imports keep both libraries out of the server bundle and the first paint.
 */
export function loadGsap(): Promise<GsapBundle> {
  // Never on the server: nothing is cached, so the browser still gets its own load.
  if (typeof window === "undefined") {
    return Promise.reject(new Error("GSAP loads in the browser only"));
  }
  gsapBundle ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
    .then(([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger);
      // Development only: lets a browser check count live triggers. Not in the published site.
      if (import.meta.env.DEV) Reflect.set(window, "__gsap", { gsap, ScrollTrigger });
      return { gsap, ScrollTrigger };
    })
    .catch((error: unknown) => {
      // Let a later caller retry instead of caching the failure for the whole visit.
      gsapBundle = undefined;
      throw error;
    });
  return gsapBundle;
}

let layoutWatchers = 0;
let stopLayoutWatch: (() => void) | undefined;

/**
 * Keeps ScrollTrigger positions fresh while the page height changes (fonts, images, tab swaps).
 * One shared observer serves every caller: it starts with the first and is disconnected, with its
 * pending timer cleared, when the last one releases. A burst of size changes schedules one refresh.
 * Returns the release function; call it in the effect cleanup (calling it again does nothing).
 */
export function watchLayout(ScrollTrigger: GsapBundle["ScrollTrigger"]): () => void {
  if (typeof document === "undefined" || typeof ResizeObserver === "undefined") return () => {};
  layoutWatchers += 1;
  if (!stopLayoutWatch) {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let seen: string | undefined;
    const observer = new ResizeObserver(([entry]) => {
      const rect = entry?.contentRect;
      const size = rect ? `${Math.round(rect.width)}x${Math.round(rect.height)}` : "";
      // The observer reports once on start, and may repeat a size: neither needs a refresh.
      const changed = seen !== undefined && size !== seen;
      seen = size;
      if (!changed) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        timer = undefined;
        ScrollTrigger.refresh();
      }, 200);
    });
    observer.observe(document.body);
    stopLayoutWatch = () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }
  let released = false;
  return () => {
    if (released) return;
    released = true;
    layoutWatchers -= 1;
    if (layoutWatchers === 0) {
      stopLayoutWatch?.();
      stopLayoutWatch = undefined;
    }
  };
}

/** How many of `total` sequential steps a scroll progress of 0 to 1 has reached. */
export function stepsReached(progress: number, total: number) {
  if (!(progress > 0)) return 0;
  return Math.min(total, Math.ceil(progress * total));
}

/**
 * Text for an animated counter: `template` is the final string ("₹79,200", "86%", "248") and
 * `progress` runs 0 to 1. Prefix, suffix, thousands separators and decimals are kept.
 */
export function countText(template: string, progress: number) {
  const match = /^(\D*)(\d[\d,]*)(\.\d+)?(.*)$/s.exec(template);
  if (!match || progress >= 1) return template;
  const [, prefix = "", whole = "", fraction = "", suffix = ""] = match;
  const decimals = fraction ? fraction.length - 1 : 0;
  const target = Number(whole.replace(/,/g, "") + fraction);
  const value = target * Math.max(progress, 0);
  const text = whole.includes(",")
    ? value.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    : value.toFixed(decimals);
  return `${prefix}${text}${suffix}`;
}
