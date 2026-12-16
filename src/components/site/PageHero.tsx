import type { ReactNode } from "react";

import { Container, Eyebrow } from "./Section";
import { TextReveal } from "./TextReveal";

/** Opening block for inner pages: eyebrow, the page's h1, a lead paragraph, optional actions. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-surface pt-32 pb-16 sm:pt-40 sm:pb-20">
      <Container>
        <div className="max-w-3xl">
          <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
          <h1 className="text-4xl leading-[1.08] font-extrabold text-balance sm:text-5xl lg:text-[3.5rem]">
            <TextReveal text={title} />
          </h1>
          <p className="animate-rise-in mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
            {lead}
          </p>
          {children ? (
            <div className="animate-rise-in mt-9 [animation-delay:120ms]">{children}</div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
