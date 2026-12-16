import { BedDemo } from "@/components/demo/BedDemo";
import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";

export function InteractiveDemo() {
  return (
    <Section id="try-it" className="border-t border-border">
      <Reveal>
        <SectionHeading
          eyebrow="Try it"
          title="Run a ward for a minute."
          lead="Select a bed, move it through discharge and cleaning, and admit the next patient. The counters and staffing ratio follow every change."
        />
      </Reveal>
      <Reveal delay={100} className="mt-12">
        <BedDemo />
        <p className="mt-3 text-xs text-muted-foreground">
          Interactive demo with illustrative data. Nothing you do here is saved.
        </p>
      </Reveal>
    </Section>
  );
}
