import { motion } from "motion/react";
import { useState } from "react";

import { ScreenPreview } from "@/components/dashboard/ScreenPreview";
import { Reveal } from "@/components/site/Reveal";
import { Container, Eyebrow } from "@/components/site/Section";
import { WorkflowStrip } from "@/components/site/WorkflowStrip";
import type { Solution } from "@/content/site";
import { swapPreviewVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * One team: its place in a visit, then the problems it faces. Choosing a problem swaps the preview
 * to the screen that answers it; every problem's text stays readable without interacting.
 */
export function TeamStory({ solution, index }: { solution: Solution; index: number }) {
  const { id, audience, heading, intro, problems, steps, role } = solution;
  const [selected, setSelected] = useState(0);
  // The first preview is server-rendered and stays put; previews chosen afterwards slide in.
  const [switched, setSwitched] = useState(false);
  const screen = (problems[selected] ?? problems[0])?.screen ?? "overview";
  const flipped = index % 2 === 1;

  return (
    <section id={id} className={cn("py-20 sm:py-24 lg:py-28", flipped && "bg-surface")}>
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className={cn("lg:col-span-5", flipped && "lg:order-2")}>
            <Eyebrow className="mb-4">{audience}</Eyebrow>
            <h2 className="text-3xl leading-[1.12] font-bold text-balance sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{intro}</p>

            <div className="mt-8">
              <p className="text-sm font-semibold text-foreground">{role}</p>
              <WorkflowStrip
                className="mt-3"
                active={steps}
                label={`Steps of a patient visit handled by ${audience.toLowerCase()}`}
              />
            </div>

            <p className="mt-10 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              Choose a problem to see the screen that answers it
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {problems.map((problem, n) => {
                const on = n === selected;
                return (
                  <li key={problem.title}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setSelected(n);
                        setSwitched(true);
                      }}
                      className={cn(
                        "flex w-full cursor-pointer gap-5 rounded-xl border p-5 text-left transition-[border-color,background-color,box-shadow] duration-(--dur-standard) ease-(--ease-out) focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden motion-reduce:transition-none",
                        on
                          ? "border-primary/40 bg-card shadow-card"
                          : "border-transparent hover:border-border hover:bg-card/60",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "font-display text-sm font-bold tabular-nums transition-colors",
                          on ? "text-primary-dark" : "text-muted-foreground",
                        )}
                      >
                        0{n + 1}
                      </span>
                      <span>
                        <span className="block font-display text-base font-bold text-foreground">
                          {problem.title}
                        </span>
                        <span className="mt-1.5 block leading-relaxed text-muted-foreground">
                          {problem.body}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={100} className="lg:sticky lg:top-28 lg:col-span-7">
            <motion.div
              key={screen}
              variants={swapPreviewVariants}
              custom={1}
              initial={switched ? "hidden" : false}
              animate="visible"
            >
              <ScreenPreview screen={screen} />
            </motion.div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
