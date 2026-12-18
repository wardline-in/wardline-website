import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";
import { aboutPage } from "@/content/site";

/** Mission and vision side by side in one dark panel. */
export function PurposeSection() {
  const { eyebrow, title, mission, vision } = aboutPage.purpose;
  const statements = [
    { label: "Our mission", text: mission },
    { label: "Our vision", text: vision },
  ];
  return (
    <Section>
      <Reveal>
        <SectionHeading eyebrow={eyebrow} title={title} />
      </Reveal>
      <Reveal delay={100} className="mt-14">
        <div className="grid overflow-hidden rounded-[1.25rem] bg-ink text-ink-foreground md:grid-cols-2">
          {statements.map(({ label, text }, i) => (
            <div
              key={label}
              className={
                i === 0
                  ? "p-8 sm:p-12"
                  : "border-t border-ink-foreground/15 p-8 sm:p-12 md:border-t-0 md:border-l"
              }
            >
              <p className="type-eyebrow text-aqua">{label}</p>
              <p className="type-h3 mt-6">{text}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
