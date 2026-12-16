/**
 * The site's 3D renders: one consistent set (matte white and teal forms, a little aqua glass, one
 * isometric angle, transparent backgrounds). Every render is shown through `Render3D`.
 */
import hospital1x from "@/assets/3d/hospital-720.webp.asset.json";
import hospital2x from "@/assets/3d/hospital-1280.webp.asset.json";
import stepRegistration1x from "@/assets/3d/step-registration-160.webp.asset.json";
import stepRegistration2x from "@/assets/3d/step-registration-320.webp.asset.json";
import stepAppointment1x from "@/assets/3d/step-appointment-160.webp.asset.json";
import stepAppointment2x from "@/assets/3d/step-appointment-320.webp.asset.json";
import stepConsultation1x from "@/assets/3d/step-consultation-160.webp.asset.json";
import stepConsultation2x from "@/assets/3d/step-consultation-320.webp.asset.json";
import stepDocumentation1x from "@/assets/3d/step-documentation-160.webp.asset.json";
import stepDocumentation2x from "@/assets/3d/step-documentation-320.webp.asset.json";
import stepBilling1x from "@/assets/3d/step-billing-160.webp.asset.json";
import stepBilling2x from "@/assets/3d/step-billing-320.webp.asset.json";
import stepReporting1x from "@/assets/3d/step-reporting-160.webp.asset.json";
import stepReporting2x from "@/assets/3d/step-reporting-320.webp.asset.json";
import teamAdministrators1x from "@/assets/3d/team-administrators-320.webp.asset.json";
import teamAdministrators2x from "@/assets/3d/team-administrators-640.webp.asset.json";
import teamClinicians1x from "@/assets/3d/team-clinicians-320.webp.asset.json";
import teamClinicians2x from "@/assets/3d/team-clinicians-640.webp.asset.json";
import teamFrontDesk1x from "@/assets/3d/team-front-desk-320.webp.asset.json";
import teamFrontDesk2x from "@/assets/3d/team-front-desk-640.webp.asset.json";
import teamFinance1x from "@/assets/3d/team-finance-320.webp.asset.json";
import teamFinance2x from "@/assets/3d/team-finance-640.webp.asset.json";
import floatCross1x from "@/assets/3d/float-cross-160.webp.asset.json";
import floatCross2x from "@/assets/3d/float-cross-320.webp.asset.json";
import floatCalendar1x from "@/assets/3d/float-calendar-160.webp.asset.json";
import floatCalendar2x from "@/assets/3d/float-calendar-320.webp.asset.json";
import floatPulse1x from "@/assets/3d/float-pulse-160.webp.asset.json";
import floatPulse2x from "@/assets/3d/float-pulse-320.webp.asset.json";
import abstractCluster1x from "@/assets/3d/abstract-cluster-320.webp.asset.json";
import abstractCluster2x from "@/assets/3d/abstract-cluster-640.webp.asset.json";
import abstractShield1x from "@/assets/3d/abstract-shield-320.webp.asset.json";
import abstractShield2x from "@/assets/3d/abstract-shield-640.webp.asset.json";
import abstractGlass1x from "@/assets/3d/abstract-glass-320.webp.asset.json";
import abstractGlass2x from "@/assets/3d/abstract-glass-640.webp.asset.json";
import featDepartments1x from "@/assets/3d/feat-departments-160.webp.asset.json";
import featDepartments2x from "@/assets/3d/feat-departments-320.webp.asset.json";
import type { SolutionId } from "@/content/site";

export type Visual = {
  src: string;
  src2x: string;
  /** Intrinsic size of `src`; `src2x` is the same picture at `width2x`. */
  width: number;
  width2x: number;
  height: number;
  /** Used when the render carries meaning on its own; empty for decoration. */
  alt: string;
};

export const visuals = {
  hospital: {
    src: hospital1x.url,
    src2x: hospital2x.url,
    width: 720,
    width2x: 1280,
    height: 480,
    alt: "Isometric model of a hospital floor with six connected rooms: reception, appointments, consulting, records, billing and reporting",
  },
  stepRegistration: {
    src: stepRegistration1x.url,
    src2x: stepRegistration2x.url,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Reception desk",
  },
  stepAppointment: {
    src: stepAppointment1x.url,
    src2x: stepAppointment2x.url,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Calendar and clock",
  },
  stepConsultation: {
    src: stepConsultation1x.url,
    src2x: stepConsultation2x.url,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Examination bed with a stethoscope",
  },
  stepDocumentation: {
    src: stepDocumentation1x.url,
    src2x: stepDocumentation2x.url,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Clipboard with a case sheet",
  },
  stepBilling: {
    src: stepBilling1x.url,
    src2x: stepBilling2x.url,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Payment terminal with a receipt",
  },
  stepReporting: {
    src: stepReporting1x.url,
    src2x: stepReporting2x.url,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Monitor showing a bar chart",
  },
  teamAdministrators: {
    src: teamAdministrators1x.url,
    src2x: teamAdministrators2x.url,
    width: 320,
    width2x: 640,
    height: 320,
    alt: "Control console with chart screens overlooking four department blocks",
  },
  teamClinicians: {
    src: teamClinicians1x.url,
    src2x: teamClinicians2x.url,
    width: 320,
    width2x: 640,
    height: 320,
    alt: "Clinical chart with a stethoscope",
  },
  teamFrontDesk: {
    src: teamFrontDesk1x.url,
    src2x: teamFrontDesk2x.url,
    width: 320,
    width2x: 640,
    height: 320,
    alt: "Reception counter with waiting chairs",
  },
  teamFinance: {
    src: teamFinance1x.url,
    src2x: teamFinance2x.url,
    width: 320,
    width2x: 640,
    height: 320,
    alt: "Payment terminal, invoices and a calculator",
  },
  floatCross: {
    src: floatCross1x.url,
    src2x: floatCross2x.url,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "",
  },
  floatCalendar: {
    src: floatCalendar1x.url,
    src2x: floatCalendar2x.url,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "",
  },
  floatPulse: {
    src: floatPulse1x.url,
    src2x: floatPulse2x.url,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "",
  },
  abstractCluster: {
    src: abstractCluster1x.url,
    src2x: abstractCluster2x.url,
    width: 320,
    width2x: 640,
    height: 320,
    alt: "",
  },
  abstractShield: {
    src: abstractShield1x.url,
    src2x: abstractShield2x.url,
    width: 320,
    width2x: 640,
    height: 320,
    alt: "",
  },
  abstractGlass: {
    src: abstractGlass1x.url,
    src2x: abstractGlass2x.url,
    width: 320,
    width2x: 640,
    height: 320,
    alt: "",
  },
  featDepartments: {
    src: featDepartments1x.url,
    src2x: featDepartments2x.url,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "",
  },
} satisfies Record<string, Visual>;

/** One render per visit step, in the order of `workflowSteps`. */
export const stepVisuals: Visual[] = [
  visuals.stepRegistration,
  visuals.stepAppointment,
  visuals.stepConsultation,
  visuals.stepDocumentation,
  visuals.stepBilling,
  visuals.stepReporting,
];

export const teamVisuals: Record<SolutionId, Visual> = {
  administrators: visuals.teamAdministrators,
  clinicians: visuals.teamClinicians,
  "front-desk": visuals.teamFrontDesk,
  finance: visuals.teamFinance,
};
