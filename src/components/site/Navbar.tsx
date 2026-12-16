import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { modules, solutions } from "@/content/site";
import { cn } from "@/lib/utils";

import { Logo } from "./Logo";

const linkBase =
  "relative inline-flex h-10 items-center gap-1 rounded-md px-3 text-sm font-medium text-foreground/70 transition-colors duration-200 after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-200 hover:text-foreground hover:after:scale-x-100 motion-reduce:after:transition-none focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring cursor-pointer";
const activeMark = "text-foreground after:scale-x-100!";

type MenuItem = { label: string; description: string; hash?: string };

const platformItems: MenuItem[] = [
  { label: "Platform overview", description: "How the Wardline platform fits together" },
  ...modules.map((m) => ({ label: m.title, description: m.summary, hash: m.id })),
];

const solutionItems: MenuItem[] = [
  { label: "All solutions", description: "Wardline for every healthcare team" },
  ...solutions.map((s) => ({
    label: s.audience,
    description: s.points.join(", "),
    hash: s.id,
  })),
];

function NavDropdown({
  label,
  to,
  items,
  active,
}: {
  label: string;
  to: "/platform" | "/solutions";
  items: MenuItem[];
  active: boolean;
}) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className={cn(linkBase, "group", active && activeMark)}>
        {label}
        <ChevronDown
          className="size-4 transition-transform group-data-[state=open]:rotate-180"
          aria-hidden="true"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={10}
        className="w-80 rounded-xl border-border p-2 shadow-float"
      >
        {items.map((item) => (
          <DropdownMenuItem key={item.label} asChild className="cursor-pointer rounded-lg p-0">
            <Link
              to={to}
              {...(item.hash ? { hash: item.hash } : {})}
              className="flex flex-col items-start gap-0.5 px-3 py-2.5"
            >
              <span className="text-sm font-semibold text-foreground">{item.label}</span>
              <span className="line-clamp-1 text-xs text-muted-foreground">{item.description}</span>
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MobileGroup({
  title,
  to,
  items,
  onNavigate,
}: {
  title: string;
  to: "/platform" | "/solutions";
  items: MenuItem[];
  onNavigate: () => void;
}) {
  return (
    <div>
      <p className="px-3 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
        {title}
      </p>
      <ul className="mt-2 flex flex-col">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              to={to}
              {...(item.hash ? { hash: item.hash } : {})}
              onClick={onNavigate}
              className="flex min-h-11 items-center rounded-lg px-3 text-[0.9375rem] font-medium text-foreground hover:bg-surface"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Navbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-border bg-background/95 shadow-card backdrop-blur-sm"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-18 w-full max-w-7xl items-center gap-6 px-5 sm:px-8">
        <Link
          to="/"
          aria-label="Wardline home"
          className="rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          <Logo />
        </Link>

        <nav aria-label="Main" className="mx-auto hidden items-center gap-1 lg:flex">
          <NavDropdown
            label="Platform"
            to="/platform"
            items={platformItems}
            active={pathname.startsWith("/platform")}
          />
          <NavDropdown
            label="Solutions"
            to="/solutions"
            items={solutionItems}
            active={pathname.startsWith("/solutions")}
          />
          <Link to="/about" className={linkBase} activeProps={{ className: activeMark }}>
            About
          </Link>
          <a href="#resources" className={linkBase}>
            Resources
          </a>
        </nav>

        <div className="ml-auto hidden items-center gap-2 lg:ml-0 lg:flex">
          <Link to="/contact" className={linkBase} activeProps={{ className: activeMark }}>
            Contact
          </Link>
          <Button asChild>
            <Link to="/contact">Book a Demo</Link>
          </Button>
        </div>

        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <Button asChild size="sm" className="hidden h-10 px-4 text-sm sm:inline-flex">
            <Link to="/contact">Book a Demo</Link>
          </Button>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="size-11" aria-label="Open menu">
                <Menu className="size-5" aria-hidden="true" />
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
              <nav aria-label="Mobile" className="flex flex-1 flex-col gap-6 px-3 py-6">
                <MobileGroup
                  title="Platform"
                  to="/platform"
                  items={platformItems}
                  onNavigate={close}
                />
                <MobileGroup
                  title="Solutions"
                  to="/solutions"
                  items={solutionItems}
                  onNavigate={close}
                />
                <div>
                  <p className="px-3 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                    Company
                  </p>
                  <ul className="mt-2 flex flex-col">
                    <li>
                      <Link
                        to="/about"
                        onClick={close}
                        className="flex min-h-11 items-center rounded-lg px-3 text-[0.9375rem] font-medium hover:bg-surface"
                      >
                        About
                      </Link>
                    </li>
                    <li>
                      <a
                        href="#resources"
                        onClick={close}
                        className="flex min-h-11 items-center rounded-lg px-3 text-[0.9375rem] font-medium hover:bg-surface"
                      >
                        Resources
                      </a>
                    </li>
                    <li>
                      <Link
                        to="/contact"
                        onClick={close}
                        className="flex min-h-11 items-center rounded-lg px-3 text-[0.9375rem] font-medium hover:bg-surface"
                      >
                        Contact
                      </Link>
                    </li>
                  </ul>
                </div>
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
        </div>
      </div>
    </header>
  );
}
