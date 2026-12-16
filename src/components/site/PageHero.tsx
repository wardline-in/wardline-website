import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Container, Eyebrow } from "./Section";
import { TextReveal } from "./TextReveal";

/**
 * Opening block for inner pages: eyebrow, the page's h1, a lead paragraph, optional actions, and
 * an optional visual that sits beside the text on wide screens.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  visual,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  children?: ReactNode;
  visual?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-surface pt-32 pb-16 sm:pt-40 sm:pb-20">
      <Container>
        <div
          className={cn(
            visual &&
              "grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12",
          )}
        >
          <div className="max-w-3xl">
            <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
            <h1 className="type-title">
              <TextReveal text={title} />
            </h1>
            <p className="type-lead animate-rise-in mt-6 max-w-2xl text-muted-foreground">{lead}</p>
            {children ? (
              <div className="animate-rise-in mt-9 [animation-delay:120ms]">{children}</div>
            ) : null}
          </div>
          {visual}
        </div>
      </Container>
    </section>
  );
}
