import { CTAButtons } from "./CTAButtons";
import { Reveal, RevealItem } from "./Reveal";
import { Container } from "./Section";
import { TextReveal } from "./TextReveal";

export function FinalCTA({
  title = "Let's make healthcare operations simpler.",
  body = "Discover how Wardline can help bring your healthcare workflows together.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.25rem] bg-ink px-6 py-16 text-center sm:px-12 sm:py-20">
            <svg
              aria-hidden="true"
              viewBox="0 0 800 300"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 size-full overflow-visible opacity-20"
            >
              <path
                className="contour-drift stroke-aqua"
                d="M0 220 C 160 220 200 90 340 90 S 520 220 640 220 S 760 140 800 140"
                fill="none"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
              <path
                className="contour-drift-reverse stroke-aqua"
                d="M0 260 C 160 260 220 150 360 150 S 540 260 660 260 S 770 200 800 200"
                fill="none"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <div
              aria-hidden="true"
              className="ambient-glow pointer-events-none absolute -top-28 -right-20 size-72 rounded-full bg-primary/30 blur-3xl"
            />
            <Reveal stagger delay={120} className="relative mx-auto max-w-2xl">
              <RevealItem>
                <h2 className="text-3xl leading-[1.12] font-bold text-balance text-ink-foreground sm:text-4xl lg:text-[2.75rem]">
                  <TextReveal text={title} />
                </h2>
              </RevealItem>
              <RevealItem>
                <p className="mt-5 text-lg leading-relaxed text-ink-foreground/75">{body}</p>
              </RevealItem>
              <RevealItem>
                <CTAButtons lead="demo" inverse className="mt-9 justify-center" />
              </RevealItem>
            </Reveal>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
