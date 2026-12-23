import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useRef, useState } from "react";

import { ScreenPreview, type ScreenId } from "@/components/dashboard/ScreenPreview";
import { PointList, Section, SectionHeading } from "@/components/site/Section";
import { useScrollFade } from "@/components/site/use-scroll-fade";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  swapGroupVariants,
  swapItemVariants,
  swapPreviewVariants,
  tabIndicatorTransition,
} from "@/lib/motion";

const tabs: {
  value: string;
  label: string;
  screen: ScreenId;
  title: string;
  body: string;
  points: string[];
}[] = [
  {
    value: "patients",
    label: "Patient Operations",
    screen: "patients",
    title: "Every patient, one continuous record",
    body: "From registration to discharge, the patient's profile and current status stay in one place, so nobody has to ask where a patient is or what happened last.",
    points: [
      "Register once, find returning patients quickly",
      "See each patient's status across departments",
      "Follow the patient journey step by step",
    ],
  },
  {
    value: "clinical",
    label: "Clinical Workflows",
    screen: "clinical",
    title: "Case sheets built around the consultation",
    body: "Clinicians work from a case sheet that already holds the patient's history, with vitals, notes, and the plan recorded in the order a consultation happens.",
    points: [
      "Vitals, notes, and plan on one sheet",
      "Previous encounters alongside the current one",
      "Clear handoff to the next department",
    ],
  },
  {
    value: "administration",
    label: "Hospital Administration",
    screen: "departments",
    title: "A working view of every department",
    body: "Administrators see patients, visits in progress, and workload for each department side by side, and can spot where attention is needed during the day.",
    points: [
      "Department workload at a glance",
      "Visits in progress by department",
      "Departments compared side by side",
    ],
  },
];

export function ProductShowcase() {
  // The first tab is server-rendered and stays put; tabs opened afterwards animate in.
  const [switched, setSwitched] = useState(false);
  const [active, setActive] = useState("patients");
  const tabStripRef = useRef<HTMLDivElement>(null);
  useScrollFade(tabStripRef);
  // 1 when the visitor moved to a later tab, -1 to an earlier one: the preview slides in from that side.
  const [direction, setDirection] = useState(1);
  const select = (value: string) => {
    const from = tabs.findIndex((tab) => tab.value === active);
    const to = tabs.findIndex((tab) => tab.value === value);
    setDirection(to >= from ? 1 : -1);
    setActive(value);
    setSwitched(true);
  };

  return (
    <Section>
      <SectionHeading
        title="Designed around the way hospitals work."
        lead="Wardline follows the real structure of hospital work: patients, clinical care, and the administration that holds them together."
      />

      <div>
        <Tabs value={active} className="mt-12" onValueChange={select}>
          <div
            ref={tabStripRef}
            className="scroll-fade-x -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0"
          >
            <TabsList className="h-auto w-max gap-1 rounded-xl border border-border bg-surface p-1.5">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="relative min-h-11 rounded-lg px-4 text-sm font-semibold text-muted-foreground transition-colors duration-200 hover:text-foreground data-[state=active]:bg-transparent data-[state=active]:text-primary-dark data-[state=active]:shadow-none sm:px-5"
                >
                  {tab.value === active ? (
                    <motion.span
                      layoutId="showcase-tab-indicator"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg bg-card shadow-card"
                      initial={false}
                      transition={tabIndicatorTransition}
                    />
                  ) : null}
                  <span className="relative">{tab.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {tabs.map((tab) => (
            <TabsContent
              key={tab.value}
              value={tab.value}
              // Every panel's text is in the server-rendered HTML, so search engines read all of it.
              // Only the open panel mounts its preview, which must be measured while visible.
              forceMount
              className="mt-8 focus-visible:outline-hidden data-[state=inactive]:hidden"
            >
              <motion.div
                key={tab.value === active ? "open" : "closed"}
                className="grid items-start gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14"
                variants={swapGroupVariants}
                initial={switched ? "hidden" : false}
                animate="visible"
              >
                <div className="lg:pt-6">
                  <motion.h3
                    variants={swapItemVariants}
                    className="text-2xl leading-tight font-bold sm:text-[1.75rem]"
                  >
                    {tab.title}
                  </motion.h3>
                  <motion.p
                    variants={swapItemVariants}
                    className="mt-4 leading-relaxed text-muted-foreground"
                  >
                    {tab.body}
                  </motion.p>
                  <motion.div variants={swapItemVariants}>
                    <PointList points={tab.points} className="mt-6" />
                  </motion.div>
                  <motion.div variants={swapItemVariants}>
                    <Link
                      to="/platform"
                      className="mt-8 inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-primary-dark hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                    >
                      See the full platform
                    </Link>
                  </motion.div>
                </div>
                <motion.div variants={swapPreviewVariants} custom={direction}>
                  {tab.value === active ? <ScreenPreview screen={tab.screen} /> : null}
                </motion.div>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </Section>
  );
}
