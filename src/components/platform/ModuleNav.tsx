import { motion } from "motion/react";
import { useEffect, useRef } from "react";

import { Container } from "@/components/site/Section";
import { useActiveSection } from "@/components/site/use-active-section";
import { useScrollFade } from "@/components/site/use-scroll-fade";
import { modules } from "@/content/site";
import { prefersReducedMotion, tabIndicatorTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ids = modules.map((module) => module.id);

/** Sticky jump bar for the six modules; highlights the one being read. */
export function ModuleNav() {
  const active = useActiveSection(ids);
  const listRef = useRef<HTMLUListElement>(null);
  useScrollFade(listRef);

  // On narrow screens the bar scrolls sideways: keep the current module's link in view.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!list || !link) return;
    const left = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    list.scrollTo({ left, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [active]);

  return (
    <nav
      aria-label="Platform modules"
      className="sticky top-18 z-30 mt-12 border-y border-border bg-surface"
    >
      <Container>
        <ul
          ref={listRef}
          className="scroll-fade-x relative -mx-5 flex gap-1 overflow-x-auto px-5 py-2.5 sm:mx-0 sm:px-0 xl:gap-0"
        >
          {modules.map(({ id, title, icon: Icon }) => {
            const current = id === active;
            return (
              <li key={id} className="shrink-0">
                <a
                  href={`#${id}`}
                  aria-current={current ? "true" : undefined}
                  className={cn(
                    "relative flex min-h-11 items-center gap-2 rounded-lg px-3.5 text-sm xl:px-3 font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden",
                    current ? "text-primary-dark" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {current ? (
                    <motion.span
                      layoutId="module-nav-indicator"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg border border-border bg-card shadow-card"
                      initial={false}
                      transition={tabIndicatorTransition}
                    />
                  ) : null}
                  <Icon className="relative size-4" aria-hidden="true" />
                  <span className="relative">{title}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </nav>
  );
}
