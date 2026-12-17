import * as Menu from "@radix-ui/react-navigation-menu";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useCallback, useEffect, useRef, type ReactNode } from "react";

import { modules, navigation, solutions } from "@/content/site";
import { moduleVisuals, teamVisuals, type Visual } from "@/content/visuals";
import { cn } from "@/lib/utils";

import { Render3D } from "./Render3D";

export const navLink =
  "relative inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-sm font-medium text-muted-foreground transition-colors duration-(--dur-micro) hover:text-foreground data-[state=open]:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none";
const activeLink = "text-primary-dark";

type Section = "platform" | "solutions" | "demo" | "about" | null;

const platformImages = modules.map((m) => moduleVisuals[m.id]);
const solutionImages = solutions.map((s) => teamVisuals[s.id]);

/** Starts loading a menu's renders when its trigger is first hovered, so they are there on open. */
const warmed = new Set<string>();
function warm(images: Visual[]) {
  for (const { src } of images) {
    if (warmed.has(src)) continue;
    warmed.add(src);
    new Image().src = src;
  }
}

/**
 * Places an absolutely positioned highlight over `target`, or hides it. Shared by the top-level
 * items and the entries inside each menu so both glide the same way.
 */
function placeHighlight(el: HTMLElement | null, target: HTMLElement | null | undefined) {
  if (!el) return;
  if (!target) {
    el.style.opacity = "0";
    return;
  }
  el.style.opacity = "1";
  el.style.width = `${target.offsetWidth}px`;
  el.style.height = `${target.offsetHeight}px`;
  el.style.transform = `translate(${target.offsetLeft}px, ${target.offsetTop}px)`;
}

const highlightClass =
  "pointer-events-none absolute top-0 left-0 opacity-0 transition-[transform,width,height,opacity] duration-(--dur-standard) ease-(--ease-out) motion-reduce:transition-none";

/**
 * Desktop navigation: Platform and Solutions menus that open on hover or click, Try it and About.
 * A soft pill glides to the hovered or focused item and rests on the current page's item.
 */
export function NavMenu({
  current,
  value,
  onValueChange,
}: {
  current: Section;
  value: string;
  onValueChange: (value: string) => void;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const openedAt = useRef(0);
  const pillRef = useRef<HTMLSpanElement>(null);

  const move = useCallback(
    (target: HTMLElement | null | undefined) => placeHighlight(pillRef.current, target),
    [],
  );
  const rest = useCallback(
    () => move(rootRef.current?.querySelector<HTMLElement>("[data-current='true']")),
    [move],
  );

  useEffect(() => {
    rest();
  }, [current, rest]);

  // Radix closes an open menu on click. A click that lands just after hover opened the menu is the
  // visitor trying to open it, so it keeps the menu open instead.
  const keepOpen = (item: string) => (event: React.MouseEvent) => {
    if (value === item && Date.now() - openedAt.current < 700) event.preventDefault();
  };
  const change = (next: string) => {
    if (next && next !== value) openedAt.current = Date.now();
    onValueChange(next);
  };

  const track = {
    onPointerEnter: (event: React.PointerEvent<HTMLElement>) => move(event.currentTarget),
    onFocus: (event: React.FocusEvent<HTMLElement>) => move(event.currentTarget),
  };
  const trigger = (item: "platform" | "solutions", images: Visual[]) => ({
    className: cn(navLink, "group", current === item && activeLink),
    "data-current": current === item,
    onClick: keepOpen(item),
    onPointerEnter: (event: React.PointerEvent<HTMLElement>) => {
      warm(images);
      move(event.currentTarget);
    },
    onFocus: (event: React.FocusEvent<HTMLElement>) => {
      warm(images);
      move(event.currentTarget);
    },
  });

  return (
    <Menu.Root
      ref={rootRef}
      value={value}
      onValueChange={change}
      delayDuration={120}
      aria-label="Main"
      className="relative mx-auto hidden lg:flex"
      onPointerLeave={rest}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) rest();
      }}
    >
      <span
        ref={pillRef}
        aria-hidden="true"
        className={cn(highlightClass, "rounded-full bg-foreground/[0.06]")}
      />
      <Menu.List className="relative flex items-center gap-0.5">
        <Menu.Item value="platform">
          <Menu.Trigger {...trigger("platform", platformImages)}>
            Platform <Chevron />
          </Menu.Trigger>
          <Menu.Content className={contentClass}>
            <PlatformPanel />
          </Menu.Content>
        </Menu.Item>
        <Menu.Item value="solutions">
          <Menu.Trigger {...trigger("solutions", solutionImages)}>
            Solutions <Chevron />
          </Menu.Trigger>
          <Menu.Content className={contentClass}>
            <SolutionsPanel />
          </Menu.Content>
        </Menu.Item>
        <Menu.Item>
          <Menu.Link asChild active={current === "demo"}>
            <Link
              to="/demo"
              className={cn(navLink, "gap-2", current === "demo" && activeLink)}
              data-current={current === "demo"}
              {...track}
            >
              <span className="nav-dot" aria-hidden="true" />
              {navigation.demo.navLabel}
            </Link>
          </Menu.Link>
        </Menu.Item>
        <Menu.Item>
          <Menu.Link asChild active={current === "about"}>
            <Link
              to="/about"
              className={cn(navLink, current === "about" && activeLink)}
              data-current={current === "about"}
              {...track}
            >
              About
            </Link>
          </Menu.Link>
        </Menu.Item>
      </Menu.List>

      <div className="absolute top-full left-1/2 -translate-x-1/2">
        {/* Opaque, not blurred: a backdrop blur nested inside the header's own blur shows nothing. */}
        <Menu.Viewport className="relative mt-4 h-(--radix-navigation-menu-viewport-height) w-(--radix-navigation-menu-viewport-width) origin-top overflow-hidden rounded-3xl border border-border bg-background shadow-preview transition-[width,height] duration-(--dur-standard) ease-(--ease-out) data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:zoom-in-95 motion-reduce:transition-none motion-reduce:data-[state=closed]:animate-none motion-reduce:data-[state=open]:animate-none" />
      </div>
    </Menu.Root>
  );
}

const contentClass =
  "absolute top-0 left-0 duration-(--dur-standard) data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out data-[motion=from-end]:slide-in-from-right-8 data-[motion=from-start]:slide-in-from-left-8 data-[motion=to-end]:slide-out-to-right-8 data-[motion=to-start]:slide-out-to-left-8 motion-reduce:animate-none";

function Chevron() {
  return (
    <ChevronDown
      className="size-3.5 text-muted-foreground transition-transform duration-(--dur-micro) group-data-[state=open]:rotate-180 motion-reduce:transition-none"
      aria-hidden="true"
    />
  );
}

/** A list whose entries share one highlight that glides to the hovered or focused entry. */
function GlideList({ className, children }: { className: string; children: ReactNode }) {
  const glowRef = useRef<HTMLSpanElement>(null);
  const move = (event: React.SyntheticEvent) =>
    placeHighlight(glowRef.current, (event.target as HTMLElement).closest<HTMLElement>("li"));
  // The highlight sits beside the list, not in it, and the entries measure from this wrapper.
  return (
    <div
      className="relative"
      onPointerOver={move}
      onFocus={move}
      onPointerLeave={() => placeHighlight(glowRef.current, null)}
    >
      <span
        ref={glowRef}
        aria-hidden="true"
        className={cn(highlightClass, "rounded-2xl bg-surface ring-1 ring-border/70")}
      />
      <ul className={className}>{children}</ul>
    </div>
  );
}

function PlatformPanel() {
  return (
    <div className="grid w-[720px] grid-cols-[minmax(0,1fr)_236px]">
      <div className="flex flex-col">
        <PanelHeading label="Platform" intro={navigation.platform.intro} />
        <GlideList className="grid grid-cols-2 p-3">
          {modules.map((m) => (
            <MenuEntry
              key={m.id}
              to="/platform"
              hash={m.id}
              visual={moduleVisuals[m.id]}
              title={m.title}
              text={m.summary}
            />
          ))}
        </GlideList>
        <PanelFooter to="/platform" label={navigation.platform.overview} />
      </div>
      <DemoCard />
    </div>
  );
}

function SolutionsPanel() {
  return (
    <div className="flex w-[600px] flex-col">
      <PanelHeading label="Solutions" intro={navigation.solutions.intro} />
      <GlideList className="grid grid-cols-2 p-3">
        {solutions.map((s) => (
          <MenuEntry
            key={s.id}
            to="/solutions"
            hash={s.id}
            visual={teamVisuals[s.id]}
            title={s.audience}
            text={s.summary}
            large
          />
        ))}
      </GlideList>
      <PanelFooter to="/solutions" label={navigation.solutions.overview} />
    </div>
  );
}

function PanelHeading({ label, intro }: { label: string; intro: string }) {
  return (
    <div className="px-6 pt-5 pb-1">
      <p className="type-eyebrow text-primary-dark">{label}</p>
      <p className="mt-1 text-sm text-muted-foreground">{intro}</p>
    </div>
  );
}

function MenuEntry({
  to,
  hash,
  visual,
  title,
  text,
  large = false,
}: {
  to: "/platform" | "/solutions";
  hash: string;
  visual: Visual;
  title: string;
  text: string;
  large?: boolean;
}) {
  return (
    <li className="relative">
      <MenuLink
        to={to}
        hash={hash}
        className="group/entry flex items-center gap-3.5 rounded-2xl p-3"
      >
        <span
          className={cn(
            "relative flex shrink-0 items-center justify-center rounded-xl bg-linear-to-b from-accent to-surface",
            large ? "size-16" : "size-12",
          )}
        >
          <Render3D
            visual={visual}
            sizes={large ? "64px" : "48px"}
            decorative
            className={cn(
              "object-contain drop-shadow-[0_6px_8px_oklch(0.319_0.051_182.9/18%)] transition-transform duration-(--dur-standard) ease-(--ease-out) group-hover/entry:-translate-y-0.5 group-hover/entry:scale-110 group-focus-visible/entry:scale-110 motion-reduce:transition-none",
              large ? "size-14" : "size-10",
            )}
          />
        </span>
        <span className="min-w-0">
          <span className="flex items-center gap-1 text-[0.8125rem] leading-5 font-semibold text-foreground">
            {title}
            <ArrowRight
              className="size-3 -translate-x-1 text-primary opacity-0 transition-[opacity,translate] duration-(--dur-micro) group-hover/entry:translate-x-0 group-hover/entry:opacity-100 group-focus-visible/entry:translate-x-0 group-focus-visible/entry:opacity-100 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </span>
          <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">{text}</span>
        </span>
      </MenuLink>
    </li>
  );
}

function PanelFooter({ to, label }: { to: "/platform" | "/solutions"; label: string }) {
  return (
    <div className="mt-auto border-t border-border bg-surface/70 px-4 py-3">
      <MenuLink
        to={to}
        className="group/more inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-primary-dark hover:bg-surface"
      >
        {label}
        <ArrowRight
          className="size-3.5 transition-transform duration-(--dur-micro) group-hover/more:translate-x-0.5 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </MenuLink>
    </div>
  );
}

/** The bed demo as a card beside the Platform modules, with a miniature ward drawn in CSS. */
function DemoCard() {
  const { eyebrow, title, body, cta } = navigation.demo;
  return (
    <div className="p-3 pl-0">
      <MenuLink
        to="/demo"
        className="group/demo relative isolate flex h-full flex-col overflow-hidden rounded-2xl bg-ink p-5 text-ink-foreground"
      >
        <span
          aria-hidden="true"
          className="absolute -top-16 -right-12 -z-10 size-48 rounded-full bg-aqua/30 blur-3xl transition-opacity duration-(--dur-standard) group-hover/demo:opacity-80"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-20 -left-10 -z-10 size-40 rounded-full bg-primary/40 blur-3xl"
        />
        <p className="flex items-center gap-2 type-eyebrow text-aqua">
          <span className="nav-dot bg-aqua" aria-hidden="true" />
          {eyebrow}
        </p>
        <p className="mt-3 font-display text-lg leading-snug font-semibold">{title}</p>
        <p className="mt-2 text-xs leading-relaxed text-ink-foreground/70">{body}</p>
        <div
          aria-hidden="true"
          className="mt-5 grid grid-cols-3 gap-1.5 rounded-xl border border-ink-foreground/10 bg-ink-foreground/5 p-2"
        >
          {Array.from({ length: 9 }, (_, i) => (
            <span
              key={i}
              className={cn(
                "mini-bed h-9 rounded-md border",
                i % 4 === 3
                  ? "border-dashed border-ink-foreground/25"
                  : "border-primary/60 bg-primary/45",
              )}
              style={{ animationDelay: `${-((i * 3.7) % 9)}s` }}
            />
          ))}
        </div>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold text-aqua">
          {cta}
          <ArrowRight
            className="size-3.5 transition-transform duration-(--dur-micro) group-hover/demo:translate-x-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </span>
      </MenuLink>
    </div>
  );
}

/** A router link that also closes the menu when chosen. */
function MenuLink({
  to,
  hash,
  className,
  children,
}: {
  to: "/demo" | "/platform" | "/solutions";
  hash?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Menu.Link asChild>
      <Link
        to={to}
        {...(hash ? { hash } : {})}
        className={cn(
          "relative transition-colors duration-(--dur-micro) focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden motion-reduce:transition-none",
          className,
        )}
      >
        {children}
      </Link>
    </Menu.Link>
  );
}
