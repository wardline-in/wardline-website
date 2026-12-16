import { ShieldCheck } from "lucide-react";

import { PreviewFrame } from "@/components/dashboard/kit";
import { DoctorsPanel, QueuePanel } from "@/components/dashboard/panels";
import { ScreenPreview } from "@/components/dashboard/ScreenPreview";
import { CTAButtons } from "@/components/site/CTAButtons";
import { Container, Eyebrow } from "@/components/site/Section";

export function HeroSection() {
  return (
    <section className="overflow-x-clip pt-32 pb-20 sm:pt-36 lg:pt-40 lg:pb-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div>
            <Eyebrow className="mb-5">Healthcare technology, reimagined</Eyebrow>
            <h1 className="text-[2.5rem] leading-[1.06] font-extrabold text-balance sm:text-5xl xl:text-[3.75rem]">
              Healthcare operations, brought together.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
              Manage hospital workflows, clinical operations, and patient experiences through one
              connected healthcare platform.
            </p>
            <CTAButtons lead="platform" className="mt-9" />
            <p className="mt-8 flex items-center gap-2.5 text-sm text-muted-foreground">
              <ShieldCheck className="size-4 shrink-0 text-primary" aria-hidden="true" />
              Designed for connected, efficient healthcare operations.
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-x-4 -top-4 -bottom-6 rounded-[1.5rem] bg-surface sm:-inset-x-6 sm:-top-6 sm:-bottom-10"
            />
            <ScreenPreview screen="overview" caption={false} className="relative" />

            <PreviewFrame
              base={270}
              label="Doctor availability panel listing four doctors and their current status"
              className="absolute -bottom-10 -left-4 hidden w-[38%] sm:block lg:-left-10"
              frameClassName="rounded-xl shadow-float"
            >
              <DoctorsPanel className="rounded-none border-0" />
            </PreviewFrame>

            <PreviewFrame
              base={250}
              label="Waiting queue panel showing three patients waiting"
              className="absolute top-[33%] -right-3 hidden w-[31%] md:block xl:-right-8"
              frameClassName="rounded-xl shadow-float"
            >
              <QueuePanel className="rounded-none border-0" />
            </PreviewFrame>

            <p className="relative mt-14 text-xs text-muted-foreground sm:mt-16 sm:text-right">
              Product preview with illustrative data.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
