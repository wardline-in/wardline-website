import { Render3D } from "@/components/site/Render3D";
import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";
import { securityPoints } from "@/content/site";
import { visuals } from "@/content/visuals";

export function SecuritySection() {
  return (
    <Section tone="surface">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Security and reliability"
            title="Built with healthcare operations in mind."
            lead="Healthcare information is sensitive and healthcare work is continuous. Wardline is designed with both in view, from who can see a record to how the platform behaves through a working day."
          />
          <Render3D
            visual={visuals.securityRecords}
            sizes="288px"
            decorative
            stage
            className="mt-10 hidden w-72 lg:block"
          />
        </Reveal>
        <Reveal delay={100}>
          <ul className="divide-y divide-border rounded-[1.25rem] border border-border bg-card">
            {securityPoints.map(({ title, body, icon: Icon }) => (
              <li key={title} className="flex gap-4 p-5 sm:gap-5 sm:p-6">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary-dark">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="type-label">{title}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
