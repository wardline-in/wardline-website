import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NavMenu } from "./NavMenu";
import { useNavScroll } from "./use-nav-scroll";

function sectionOf(pathname: string) {
  if (pathname.startsWith("/platform")) return "platform";
  if (pathname.startsWith("/solutions")) return "solutions";
  if (pathname.startsWith("/demo")) return "demo";
  if (pathname.startsWith("/about")) return "about";
  return null;
}

/**
 * The site header: a frosted pill that floats below the top edge. Once the page scrolls it narrows,
 * firms up and slims, hides while the visitor scrolls down and returns on any scroll up. It stays in
 * view while a menu is open or anything inside it has keyboard focus. A thin line along the pill's
 * bottom edge shows reading progress.
 */
export function Navbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const current = sectionOf(pathname);
  const [menu, setMenu] = useState("");
  const [sheetOpen, setSheetOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const { atTop, hidden } = useNavScroll(progressRef);
  const hide = hidden && menu === "" && !sheetOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 px-3 pt-3 transition-[translate] duration-(--dur-standard) ease-(--ease-out) motion-reduce:transition-none sm:px-5",
        hide && "-translate-y-[calc(100%+0.75rem)] has-[:focus-visible]:translate-y-0",
      )}
    >
      <div
        className={cn(
          "relative mx-auto flex items-center gap-4 rounded-full border pl-4 backdrop-blur-xl backdrop-saturate-150 transition-[max-width,height,background-color,border-color,box-shadow] duration-(--dur-standard) ease-(--ease-out) motion-reduce:transition-none sm:pl-5",
          atTop
            ? "h-16 max-w-7xl border-border/60 bg-background/60 pr-3 shadow-card"
            : "h-14 max-w-6xl border-border bg-background/85 pr-2 shadow-float",
        )}
      >
        {/* Holds the logo's width from before its W folds in, so the centred menu does not slide. */}
        <div className="flex lg:min-w-[10.5rem]">
          <Link
            to="/"
            aria-label="Wardline home"
            className="flex items-center rounded-full focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            <Logo merge />
          </Link>
        </div>

        <NavMenu current={current} value={menu} onValueChange={setMenu} />

        <div className="ml-auto hidden items-center gap-1 lg:ml-0 lg:flex">
          <DemoButton className="h-10 rounded-full pr-3.5 pl-4.5 shadow-card" />
        </div>

        <div className="ml-auto flex items-center gap-1.5 lg:hidden">
          <DemoButton className="h-10 rounded-full px-3.5 text-sm" />
          <MobileNav
            open={sheetOpen}
            onOpenChange={setSheetOpen}
            current={current === "platform" || current === "solutions" ? current : null}
          />
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 -bottom-px h-0.5 overflow-hidden rounded-full motion-reduce:hidden"
        >
          <span
            ref={progressRef}
            className={cn(
              "block size-full origin-left rounded-full bg-linear-to-r from-primary to-aqua transition-opacity duration-(--dur-standard)",
              atTop ? "opacity-0" : "opacity-100",
            )}
            style={{ transform: "scaleX(0)" }}
          />
        </span>
      </div>
    </header>
  );
}

function DemoButton({ className }: { className?: string }) {
  return (
    <Button asChild className={cn("group/cta", className)}>
      <Link to="/contact">
        Book a Demo
        <ArrowRight
          className="size-4 transition-transform duration-(--dur-micro) group-hover/cta:translate-x-0.5 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </Link>
    </Button>
  );
}
