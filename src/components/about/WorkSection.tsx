import { Link } from "@tanstack/react-router";

import { Render3D } from "@/components/site/Render3D";
import { Reveal, RevealItem } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";
import { aboutPage, modules } from "@/content/site";
import { moduleVisuals } from "@/content/visuals";

/** The platform's modules as one grid, each linking to its section on /platform. */
export function WorkSection() {
  const { eyebrow, title, lead } = aboutPage.work;
  return (
    <Section tone="surface">
      <Reveal>
        <SectionHeading eyebrow={eyebrow} title={title} lead={lead} />
      </Reveal>
      <Reveal
        stagger
        className="mt-14 grid gap-px overflow-hidden rounded-[1.25rem] border border-border bg-border sm:grid-cols-2 lg:grid-cols-3"
      >
        {modules.map(({ id, title: moduleTitle, summary }) => (
          <RevealItem key={id} className="bg-card">
            <article className="group relative flex h-full flex-col p-7 transition-colors duration-(--dur-standard) hover:bg-surface motion-reduce:transition-none sm:p-8">
              <Render3D visual={moduleVisuals[id]} sizes="56px" decorative className="w-14" />
              <h3 className="type-card mt-6">{moduleTitle}</h3>
              <p className="mt-2 mb-6 leading-relaxed text-muted-foreground">{summary}</p>
              <Link
                to="/platform"
                hash={id}
                className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary-dark underline-offset-4 after:absolute after:inset-0 group-hover:underline focus-visible:underline focus-visible:outline-hidden"
              >
                See the module
                <span className="sr-only">: {moduleTitle}</span>
              </Link>
            </article>
          </RevealItem>
        ))}
      </Reveal>
    </Section>
  );
}
