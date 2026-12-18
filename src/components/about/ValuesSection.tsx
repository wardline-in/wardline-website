import { Render3D } from "@/components/site/Render3D";
import { Reveal, RevealItem } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";
import { aboutPage, values } from "@/content/site";
import { valueVisuals } from "@/content/visuals";

/** The four values as plain text columns. */
export function ValuesSection() {
  const { eyebrow, title, lead } = aboutPage.values;
  return (
    <Section tone="surface">
      <Reveal>
        <SectionHeading eyebrow={eyebrow} title={title} lead={lead} />
      </Reveal>
      <Reveal stagger className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {values.map(({ title: valueTitle, body }, i) => (
          <RevealItem key={valueTitle}>
            <article className="border-t-2 border-primary/30 pt-6">
              <Render3D visual={valueVisuals[i]!} sizes="56px" decorative className="w-14" />
              <h3 className="type-card mt-4">{valueTitle}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{body}</p>
            </article>
          </RevealItem>
        ))}
      </Reveal>
    </Section>
  );
}
