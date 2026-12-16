import type { ReactNode } from "react";

import { PreviewFrame } from "./kit";
import {
  AppointmentsScreen,
  BillingScreen,
  ClinicalScreen,
  DepartmentsScreen,
  OverviewScreen,
  PatientsScreen,
  ReportsScreen,
} from "./screens";

export type ScreenId =
  "overview" | "patients" | "appointments" | "clinical" | "billing" | "departments" | "analytics";

const screens: Record<ScreenId, { label: string; node: ReactNode }> = {
  overview: {
    label:
      "Wardline hospital overview dashboard showing patient statistics, weekly visits, the appointment schedule, recent patient activity, and department activity",
    node: <OverviewScreen />,
  },
  patients: {
    label:
      "Wardline patients screen showing a list of today's patients beside one patient's profile and journey",
    node: <PatientsScreen />,
  },
  appointments: {
    label:
      "Wardline appointments screen showing a schedule by doctor beside the waiting queue",
    node: <AppointmentsScreen />,
  },
  clinical: {
    label:
      "Wardline case sheet screen showing a patient's vitals, consultation notes, plan, and encounter history",
    node: <ClinicalScreen />,
  },
  billing: {
    label: "Wardline billing screen showing today's bills beside a collections summary",
    node: <BillingScreen />,
  },
  departments: {
    label:
      "Wardline departments screen showing workload, staff on duty, and capacity for each department",
    node: <DepartmentsScreen />,
  },
  analytics: {
    label:
      "Wardline reports screen showing visit trends, appointment utilization, saved management reports, and collections",
    node: <ReportsScreen />,
  },
};

/** A full application screen inside a scaled preview frame. */
export function ScreenPreview({
  screen,
  className,
  caption = true,
}: {
  screen: ScreenId;
  className?: string | undefined;
  caption?: boolean;
}) {
  const { label, node } = screens[screen];
  return (
    <PreviewFrame
      base={980}
      compactBase={560}
      label={label}
      caption={caption}
      {...(className ? { className } : {})}
    >
      {node}
    </PreviewFrame>
  );
}
