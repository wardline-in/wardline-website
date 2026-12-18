import { Reveal, RevealItem } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";
import { aboutPage, values } from "@/content/site";

/** The four values as numbered cards. */
export function ValuesSection() {
  const { eyebrow, title, lead } = aboutPage.values;
  return (
    <Section tone="surface">
      <Reveal>
        <SectionHeading eyebrow={eyebrow} title={title} lead={lead} />
      </Reveal>
      <Reveal stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {values.map(({ title: valueTitle, body, icon: Icon }, i) => (
          <RevealItem key={valueTitle}>
            <article className="flex h-full flex-col rounded-[1.25rem] border border-border bg-card p-7">
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary-dark">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span
                  aria-hidden="true"
                  className="font-display text-sm font-bold text-primary-dark tabular-nums"
                >
                  0{i + 1}
                </span>
              </div>
              <h3 className="type-card mt-6">{valueTitle}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
            </article>
          </RevealItem>
        ))}
      </Reveal>
    </Section>
  );
}
