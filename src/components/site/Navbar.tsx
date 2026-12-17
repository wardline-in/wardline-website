import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ChevronDown,
  Layers3,
  Menu,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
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
  "relative inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 text-sm font-medium text-muted-foreground transition-colors duration-(--dur-micro) hover:bg-surface hover:text-foreground data-[state=open]:bg-surface data-[state=open]:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring after:absolute after:inset-x-3.5 after:bottom-0 after:h-0.5 after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-(--dur-standard) motion-reduce:transition-none motion-reduce:after:transition-none";
const activeMark = "text-foreground bg-surface/70 after:scale-x-100!";

type MenuItem = { label: string; description: string; icon: LucideIcon; hash?: string };

const platformItems: MenuItem[] = [
  {
    label: "Platform overview",
    description: "How the Wardline platform fits together",
    icon: Layers3,
  },
  ...modules.map((m) => ({ label: m.title, description: m.summary, hash: m.id, icon: m.icon })),
];

const solutionItems: MenuItem[] = [
  { label: "All solutions", description: "Wardline for every healthcare team", icon: UsersRound },
  ...solutions.map((s) => ({
    label: s.audience,
    description: s.points.join(", "),
    hash: s.id,
    icon: s.icon,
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
  const overview = items.find((item) => !item.hash);
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className={cn(linkBase, "group", active && activeMark)}>
        {label}
        <ChevronDown
          className="size-3.5 text-muted-foreground transition-transform duration-(--dur-micro) group-data-[state=open]:rotate-180 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="center"
        sideOffset={12}
        collisionPadding={20}
        aria-label={label}
        className="w-[560px] max-w-[calc(100vw-40px)] rounded-2xl border-border bg-background p-0 shadow-float duration-(--dur-micro) motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none"
      >
        <div className="border-b border-border px-6 py-4">
          <p className="type-eyebrow text-primary">{label}</p>
          <p className="mt-1 text-sm text-muted-foreground">{overview?.description}</p>
        </div>
        <div className="grid grid-cols-2 gap-1 p-3">
          {items
            .filter((item) => item.hash)
            .map((item) => (
              <DropdownMenuItem
                key={item.label}
                asChild
                className="group cursor-pointer rounded-xl p-0 focus:bg-surface"
              >
                <Link
                  to={to}
                  {...(item.hash ? { hash: item.hash } : {})}
                  className="flex items-start gap-3 p-3"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/8 text-primary transition-colors duration-(--dur-micro) group-focus:bg-primary/15">
                    <item.icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.8125rem] leading-5 font-semibold text-foreground">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </span>
                  </span>
                </Link>
              </DropdownMenuItem>
            ))}
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-border bg-surface/70 px-4 py-3">
          <DropdownMenuItem
            asChild
            className="cursor-pointer rounded-lg px-2 py-2 text-xs font-semibold text-primary focus:bg-primary/8 focus:text-primary"
          >
            <Link to={to}>
              {overview?.label}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </DropdownMenuItem>
          {to === "/platform" && (
            <DropdownMenuItem
              asChild
              className="cursor-pointer rounded-lg px-2 py-2 text-xs text-muted-foreground focus:bg-primary/8"
            >
              <Link to="/" hash="try-it">
                Try the bed demo <ArrowUpRight aria-hidden="true" />
              </Link>
            </DropdownMenuItem>
          )}
        </div>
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
      <p className="type-eyebrow px-3 text-muted-foreground">{title}</p>
      <ul className="mt-2 flex flex-col">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              to={to}
              {...(item.hash ? { hash: item.hash } : {})}
              onClick={onNavigate}
              className="flex min-h-12 items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-foreground hover:bg-surface focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/8 text-primary">
                <item.icon className="size-4" aria-hidden="true" />
              </span>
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
        "fixed inset-x-0 top-0 z-40 border-b bg-background/85 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-(--dur-standard) motion-reduce:transition-none",
        scrolled ? "border-border bg-background/95 shadow-card" : "border-border/70",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-6 px-5 sm:px-8">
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

        <div className="ml-auto hidden items-center gap-2 border-l border-border pl-5 lg:ml-0 lg:flex">
          <Link to="/contact" className={linkBase} activeProps={{ className: activeMark }}>
            Contact
          </Link>
          <Button asChild className="h-10 rounded-lg px-4">
            <Link to="/contact">
              Book a Demo <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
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
                  <p className="type-eyebrow px-3 text-muted-foreground">Company</p>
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
