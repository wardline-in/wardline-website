import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { TextReveal } from "./TextReveal";

export function Container({
  className,
  children,
}: {
  className?: string | undefined;
  children: ReactNode;
}) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Section({
  id,
  tone = "default",
  className,
  children,
}: {
  id?: string;
  tone?: "default" | "surface";
  className?: string | undefined;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("py-20 sm:py-24 lg:py-28", tone === "surface" && "bg-surface", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("type-eyebrow text-primary-dark", className)}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  className?: string | undefined;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? <Eyebrow className="mb-4">{eyebrow}</Eyebrow> : null}
      <h2 className="type-h2">
        <TextReveal text={title} />
      </h2>
      {lead ? <p className="type-lead mt-5 text-muted-foreground">{lead}</p> : null}
    </div>
  );
}

/** Checked list used for feature points. */
export function PointList({ points, className }: { points: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-2.5", className)}>
      {points.map((point) => (
        <li
          key={point}
          className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-foreground/80"
        >
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
          {point}
        </li>
      ))}
    </ul>
  );
}
