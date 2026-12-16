import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";
import { solutions, workflowSteps } from "@/content/site";

/** Who works at which step of a visit: four teams against the six workflow steps. */
export function TeamsAcrossVisit() {
  return (
    <Section className="border-t border-border">
      <Reveal>
        <SectionHeading
          eyebrow="Connected workflows"
          title="Four teams, one visit."
          lead="Each team picks up the visit where the previous one left it, working from the same patient record."
        />
      </Reveal>
      <Reveal delay={100} className="mt-12">
        <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[44rem] table-fixed border-separate border-spacing-0 text-left">
            <caption className="sr-only">
              Which steps of a patient visit each team works on in Wardline
            </caption>
            <thead>
              <tr>
                <th
                  scope="col"
                  className="w-[22%] pb-4 text-sm font-semibold text-muted-foreground"
                >
                  Team
                </th>
                {workflowSteps.map(({ title, icon: Icon }, i) => (
                  <th key={title} scope="col" className="px-1 pb-4 text-center align-bottom">
                    <span className="flex flex-col items-center gap-2">
                      <span className="flex size-9 items-center justify-center rounded-xl border border-border bg-card text-primary-dark shadow-card">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="text-xs leading-tight font-semibold">
                        <span className="text-muted-foreground">{i + 1}. </span>
                        {title}
                      </span>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {solutions.map(({ id, audience, steps }) => (
                <tr key={id} className="group">
                  <th
                    scope="row"
                    className="border-t border-border py-5 pr-4 font-display font-bold"
                  >
                    <a
                      href={`#${id}`}
                      className="rounded-sm transition-colors hover:text-primary-dark focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                    >
                      {audience}
                    </a>
                  </th>
                  {workflowSteps.map(({ title }, i) => {
                    const on = steps.includes(i);
                    const joinsPrevious = on && steps.includes(i - 1);
                    return (
                      <td key={title} className="relative border-t border-border px-1 py-5">
                        {joinsPrevious ? (
                          <span
                            aria-hidden="true"
                            className="absolute top-1/2 right-1/2 h-0.5 w-full -translate-y-1/2 bg-primary/35"
                          />
                        ) : null}
                        <span
                          aria-hidden="true"
                          className={
                            on
                              ? "relative mx-auto block size-3.5 rounded-full bg-primary ring-4 ring-accent transition-transform duration-(--dur-standard) ease-(--ease-out) group-hover:scale-125 motion-reduce:transition-none"
                              : "relative mx-auto block size-1.5 rounded-full bg-border"
                          }
                        />
                        <span className="sr-only">{on ? "Involved" : "Not involved"}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </Section>
  );
}
