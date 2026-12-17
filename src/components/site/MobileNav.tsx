import { Link } from "@tanstack/react-router";
import { Menu as MenuIcon } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { modules, navigation, solutions } from "@/content/site";
import { moduleVisuals, teamVisuals, type Visual } from "@/content/visuals";
import { cn } from "@/lib/utils";

import { Logo } from "./Logo";
import { Render3D } from "./Render3D";

type Entry = { label: string; visual: Visual; hash: string };

const platformEntries: Entry[] = modules.map((m) => ({
  label: m.title,
  hash: m.id,
  visual: moduleVisuals[m.id],
}));
const solutionEntries: Entry[] = solutions.map((s) => ({
  label: s.audience,
  hash: s.id,
  visual: teamVisuals[s.id],
}));

const focusRing = "focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden";
const rowLink = cn(
  "flex min-h-11 items-center rounded-lg px-3 text-[0.9375rem] font-medium text-foreground hover:bg-surface",
  focusRing,
);
const currentRow = "bg-surface text-primary-dark";

/** The phone and tablet menu: a side sheet with collapsible Platform and Solutions groups. */
export function MobileNav({
  open,
  onOpenChange,
  current,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  current: "platform" | "solutions" | null;
}) {
  const close = () => onOpenChange(false);
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="size-10 rounded-full bg-background/70"
          aria-label="Open menu"
        >
          <MenuIcon className="size-5" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="flex w-[88%] flex-col gap-0 overflow-y-auto p-0 sm:max-w-sm"
      >
        <div className="border-b border-border px-6 py-5">
          <SheetTitle asChild>
            <div>
              <Logo />
              <span className="sr-only">menu</span>
            </div>
          </SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </div>
        <nav aria-label="Mobile" className="flex flex-1 flex-col gap-2 px-3 py-4">
          <Accordion type="single" collapsible {...(current ? { defaultValue: current } : {})}>
            <Group
              value="platform"
              title="Platform"
              to="/platform"
              overview={navigation.platform.overview}
              entries={platformEntries}
              current={current === "platform"}
              onNavigate={close}
            />
            <Group
              value="solutions"
              title="Solutions"
              to="/solutions"
              overview={navigation.solutions.overview}
              entries={solutionEntries}
              current={current === "solutions"}
              onNavigate={close}
            />
          </Accordion>
          <ul className="flex flex-col">
            <li>
              <Link
                to="/demo"
                onClick={close}
                className={cn(rowLink, "gap-2.5")}
                activeProps={{ className: currentRow }}
              >
                <span className="nav-dot" aria-hidden="true" />
                {navigation.demo.navLabel}
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                onClick={close}
                className={rowLink}
                activeProps={{ className: currentRow }}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                onClick={close}
                className={rowLink}
                activeProps={{ className: currentRow }}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <div className="border-t border-border p-5">
          <Button asChild size="lg" className="w-full">
            <Link to="/contact" onClick={close}>
              Book a Demo
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function Group({
  value,
  title,
  to,
  overview,
  entries,
  current,
  onNavigate,
}: {
  value: string;
  title: string;
  to: "/platform" | "/solutions";
  overview: string;
  entries: Entry[];
  current: boolean;
  onNavigate: () => void;
}) {
  return (
    <AccordionItem value={value} className="border-b-0">
      <AccordionTrigger
        className={cn(
          "min-h-11 rounded-lg px-3 py-0 text-[0.9375rem] font-medium hover:bg-surface hover:no-underline",
          focusRing,
          current && "text-primary-dark",
        )}
      >
        {title}
      </AccordionTrigger>
      <AccordionContent className="pt-1 pb-2">
        <ul className="flex flex-col border-l border-border ml-5 pl-2">
          <li>
            <Link
              to={to}
              onClick={onNavigate}
              className={cn(rowLink, "min-h-10 text-sm font-semibold text-primary-dark")}
            >
              {overview}
            </Link>
          </li>
          {entries.map(({ label, hash, visual }) => (
            <li key={label}>
              <Link
                to={to}
                hash={hash}
                onClick={onNavigate}
                className={cn(rowLink, "min-h-12 gap-3 text-sm")}
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-linear-to-b from-accent to-surface">
                  <Render3D
                    visual={visual}
                    sizes="32px"
                    decorative
                    className="size-8 object-contain"
                  />
                </span>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </AccordionContent>
    </AccordionItem>
  );
}
