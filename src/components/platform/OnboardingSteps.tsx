import { Section, SectionHeading } from "@/components/site/Section";
import { onboardingSteps } from "@/content/site";

/** The three onboarding stages, numbered because they happen in this order. */
export function OnboardingSteps() {
  return (
    <Section className="border-t border-border">
      <SectionHeading
        title="How onboarding works."
        lead="Training comes before go-live, shaped to each role, and help continues after it."
      />
      <ol className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
        {onboardingSteps.map(({ title, body }, i) => (
          <li key={title} className="border-t-2 border-primary/30 pt-6">
            <span className="flex size-9 items-center justify-center rounded-full bg-accent text-sm font-semibold text-primary-dark">
              {i + 1}
            </span>
            <h3 className="type-card mt-4">{title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
