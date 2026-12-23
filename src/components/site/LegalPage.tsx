import { Link } from "@tanstack/react-router";
import { FileClock } from "lucide-react";
import type { ReactNode } from "react";

import type { LegalBlock, LegalDocument } from "@/content/legal";
import { formatDate } from "@/lib/dates";

import { LastUpdated } from "./LastUpdated";
import { PageHero } from "./PageHero";
import { Container } from "./Section";

/** Renders [[placeholder]] spans highlighted, so missing information is never mistaken for text. */
function withPlaceholders(text: string): ReactNode[] {
  return text.split(/\[\[(.+?)\]\]/g).map((part, index) =>
    index % 2 === 1 ? (
      <mark
        key={index}
        className="box-decoration-clone rounded-md bg-aqua/30 px-1.5 py-0.5 font-medium text-foreground"
      >
        To be confirmed: {part}
      </mark>
    ) : (
      part
    ),
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") {
    return <p className="leading-relaxed text-foreground/80">{withPlaceholders(block)}</p>;
  }
  return (
    <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-foreground/80 marker:text-primary">
      {block.list.map((item) => (
        <li key={item}>{withPlaceholders(item)}</li>
      ))}
    </ul>
  );
}

function StatusList({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <h3 className="type-label">{label}</h3>
      <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

/** Layout for legal documents. A draft is shown with its review status; a final document is not. */
export function LegalPage({
  title,
  lead,
  document,
}: {
  title: string;
  lead: string;
  document: LegalDocument;
}) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} lead={lead} />
      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            {document.status === "final" ? (
              <LastUpdated date={document.lastEdited} />
            ) : (
              <div className="rounded-[1.25rem] border border-border bg-surface p-6">
                <div className="flex gap-4">
                  <FileClock
                    className="mt-0.5 size-5 shrink-0 text-primary-dark"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="type-label">Draft, pending legal review</h2>
                    <p className="mt-1 leading-relaxed text-muted-foreground">
                      This is a working draft, last edited {formatDate(document.lastEdited)}. It has
                      not been reviewed or approved by a legal adviser and is not yet in force.
                      Highlighted passages mark information that is still to be confirmed.
                    </p>
                  </div>
                </div>
                <div className="mt-6 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
                  <StatusList label="Verified business information" items={document.verified} />
                  <StatusList label="Still to be confirmed" items={document.pending} />
                </div>
                <p className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">
                  Approved content: none yet.
                </p>
              </div>
            )}

            <div className="mt-12 flex flex-col gap-10">
              {document.sections.map((section) => (
                <section key={section.title} className="flex flex-col gap-4">
                  <h2 className="type-h3">{section.title}</h2>
                  {section.blocks.map((block, index) => (
                    <Block key={index} block={block} />
                  ))}
                </section>
              ))}
            </div>

            <p className="mt-12 border-t border-border pt-8 leading-relaxed text-muted-foreground">
              {document.status === "final" ? "Questions?" : "Questions in the meantime?"} Visit the{" "}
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
