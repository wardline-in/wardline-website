import { Link } from "@tanstack/react-router";
import { FileClock } from "lucide-react";

import { PageHero } from "./PageHero";
import { Container } from "./Section";

/** Placeholder layout for legal pages until the final text is supplied. */
export function LegalPage({
  title,
  lead,
  documentName,
  topics,
}: {
  title: string;
  lead: string;
  documentName: string;
  topics: string[];
}) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} lead={lead} />
      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <div className="flex gap-4 rounded-[1.25rem] border border-border bg-surface p-6">
              <FileClock className="mt-0.5 size-5 shrink-0 text-primary-dark" aria-hidden="true" />
              <div>
                <h2 className="font-display text-base font-bold">Placeholder page</h2>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  Wardline's {documentName} has not been published yet. This page reserves its place
                  and is not a legal document.
                </p>
              </div>
            </div>

            <h2 className="mt-12 text-2xl font-bold">
              What the final document is expected to cover
            </h2>
            <ul className="mt-6 flex flex-col divide-y divide-border border-y border-border">
              {topics.map((topic) => (
                <li key={topic} className="py-4 text-foreground/80">
                  {topic}
                </li>
              ))}
            </ul>

            <p className="mt-10 leading-relaxed text-muted-foreground">
              Questions in the meantime? Visit the{" "}
              <Link to="/contact" className="font-semibold text-primary-dark hover:underline">
                contact page
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
