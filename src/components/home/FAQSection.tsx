import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";

import { Render3D } from "@/components/site/Render3D";
import { PointList, Section, SectionHeading } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { faqs } from "@/content/site";
import { visuals } from "@/content/visuals";

/**
 * Buyer questions as native disclosure rows: every answer is in the server-rendered HTML, works
 * without JavaScript, and opens with the keyboard.
 */
export function FAQSection() {
  return (
    <Section className="border-t border-border">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            title="Common questions."
            lead="What hospitals usually ask before a demo."
          />
          <div className="mt-10 max-w-md rounded-[1.25rem] bg-ink p-6 text-ink-foreground">
            <Render3D visual={visuals.faqAsk} sizes="72px" decorative className="w-[4.5rem]" />
            <h3 className="type-card mt-4">Still have a question?</h3>
            <p className="mt-2 leading-relaxed text-ink-foreground/75">
              Ask our team about your hospital's workflows, data, or pricing.
            </p>
            <Button asChild variant="inverse" className="mt-5">
              <Link to="/contact">Contact our team</Link>
            </Button>
          </div>
        </div>
        <div className="border-t border-border">
          {faqs.map(({ question, answer, points, link }) => (
            <details key={question} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-5 text-left type-label text-base focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-hidden [&::-webkit-details-marker]:hidden">
                {question}
                <Plus
                  className="size-5 shrink-0 text-primary-dark transition-transform duration-(--dur-standard) group-open:rotate-45 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <div className="max-w-2xl pb-6 leading-relaxed text-muted-foreground">
                <p>{answer}</p>
                {points ? <PointList points={points} className="mt-3" /> : null}
                {link ? (
                  <Link
                    to={link.to}
                    className="mt-3 inline-block font-semibold text-primary-dark underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </Link>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
