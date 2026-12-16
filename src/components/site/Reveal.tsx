import { motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { revealGroupVariants, revealVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Fades content in as it scrolls into view. Content renders visible on the server; only elements
 * that start below the viewport are hidden after hydration, and never for reduced-motion visitors.
 * With `stagger`, the wrapper stays put and its `RevealItem` children enter one after another.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  stagger = false,
}: {
  children: ReactNode;
  className?: string | undefined;
  /** Milliseconds. */
  delay?: number;
  stagger?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "pending" | "shown">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    setState("pending");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState("shown");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      data-reveal={state}
      className={cn(className)}
      initial={false}
      animate={state}
      variants={stagger ? revealGroupVariants : revealVariants}
      custom={delay / 1000}
    >
      {children}
    </motion.div>
  );
}

/** One staggered child of `<Reveal stagger>`. */
export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={revealVariants}>
      {children}
    </motion.div>
  );
}
