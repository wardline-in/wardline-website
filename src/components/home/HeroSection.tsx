import { ShieldCheck } from "lucide-react";

import { PreviewFrame } from "@/components/dashboard/kit";
import { DoctorsPanel, QueuePanel } from "@/components/dashboard/panels";
import { ScreenPreview } from "@/components/dashboard/ScreenPreview";
import { CTAButtons } from "@/components/site/CTAButtons";
import { Parallax } from "@/components/site/Parallax";
import { Render3D } from "@/components/site/Render3D";
import { Container, Eyebrow } from "@/components/site/Section";
import { TextReveal } from "@/components/site/TextReveal";
import { visuals } from "@/content/visuals";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-x-clip pt-32 pb-20 sm:pt-36 lg:pt-40 lg:pb-28">
      <div aria-hidden="true" className="hero-grid absolute inset-x-0 top-0 -z-10 h-[46rem]" />
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div>
            <Eyebrow className="animate-rise-in mb-5">Healthcare technology, reimagined</Eyebrow>
            <h1 className="type-display">
              <TextReveal text="Healthcare operations, brought together." />
            </h1>
            <p className="type-lead animate-rise-in mt-6 max-w-xl text-muted-foreground [animation-delay:160ms]">
              Manage hospital workflows, clinical operations, and patient experiences through one
              connected healthcare platform.
            </p>
            <CTAButtons lead="platform" className="animate-rise-in mt-9 [animation-delay:260ms]" />
            <p className="animate-rise-in mt-8 flex items-center gap-2.5 text-sm text-muted-foreground [animation-delay:340ms]">
              <ShieldCheck className="size-4 shrink-0 text-primary" aria-hidden="true" />
              Designed for connected, efficient healthcare operations.
            </p>
          </div>

          <div className="animate-rise-in relative [animation-delay:120ms]">
            <svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              className="ambient-spin absolute -top-20 -right-20 hidden size-80 text-aqua sm:block"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="100" cy="100" r="98" strokeWidth="0.6" strokeDasharray="2 7" />
              <circle cx="100" cy="100" r="74" strokeWidth="0.6" opacity="0.6" />
            </svg>
            <div
              aria-hidden="true"
              className="absolute -inset-x-4 -top-4 -bottom-6 rounded-[1.5rem] bg-surface sm:-inset-x-6 sm:-top-6 sm:-bottom-10"
            />
            {/* Ambient colour: two soft brand-tinted glows drifting slowly behind the dashboard. */}
            <div
              aria-hidden="true"
              className="ambient-glow absolute -top-10 right-[8%] size-56 rounded-full bg-aqua/35 blur-3xl sm:size-72"
            />
            <div
              aria-hidden="true"
              className="ambient-glow-reverse absolute -bottom-12 left-[6%] size-48 rounded-full bg-primary/15 blur-3xl sm:size-64"
            />
            {/* Depth: one object behind the dashboard, two in front. Wide screens only. */}
            <Parallax
              depth={0.5}
              className="animate-rise-in pointer-events-none absolute -top-16 -left-14 hidden w-24 lg:block xl:w-28 [animation-delay:420ms]"
            >
              <Render3D visual={visuals.floatCross} sizes="112px" decorative eager />
            </Parallax>
            <ScreenPreview screen="overview" className="relative" />
            <Parallax
              depth={1}
              className="animate-rise-in pointer-events-none absolute -top-12 right-[24%] hidden w-16 lg:block xl:w-20 [animation-delay:600ms]"
            >
              <Render3D visual={visuals.floatCalendar} sizes="80px" decorative eager />
            </Parallax>
            <Parallax
              depth={0.8}
              className="animate-rise-in pointer-events-none absolute right-[9%] -bottom-12 hidden w-16 lg:block xl:w-20 [animation-delay:740ms]"
            >
              <Render3D visual={visuals.floatPulse} sizes="80px" decorative eager />
            </Parallax>

            {/* Outer wrapper: one-off entrance. Inner frame: the endless float. */}
            <div className="animate-rise-in absolute -bottom-10 -left-4 hidden w-[38%] [animation-delay:520ms] sm:block lg:-left-10">
              <PreviewFrame
                base={270}
                label="Doctor availability panel listing four doctors and their current status"
                className="motion-float"
                frameClassName="rounded-xl shadow-float"
              >
                <DoctorsPanel className="rounded-none border-0" />
              </PreviewFrame>
            </div>

            <div className="animate-rise-in absolute top-[33%] -right-3 hidden w-[31%] [animation-delay:660ms] md:block xl:-right-8">
              <PreviewFrame
                base={250}
                label="Waiting queue panel showing three patients waiting"
                className="motion-float-alt"
                frameClassName="rounded-xl shadow-float"
              >
                <QueuePanel className="rounded-none border-0" />
              </PreviewFrame>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
