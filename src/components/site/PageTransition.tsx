import { motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

import { pageEnter } from "@/lib/motion";

/**
 * The page's <main>, keyed by path so each client navigation fades the new page in. The first
 * (server-rendered) page is left as is, so nothing is hidden before hydration.
 */
export function PageTransition({ pathname, children }: { pathname: string; children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  return (
    <motion.main
      id="main"
      key={pathname}
      className="flex-1"
      initial={hydrated ? pageEnter.initial : false}
      animate={pageEnter.animate}
      transition={pageEnter.transition}
    >
      {children}
    </motion.main>
  );
}
