/**
 * The site's 3D renders: one consistent set (matte white and teal forms, a little aqua glass, one
 * isometric angle, transparent backgrounds). Every render is shown through `Render3D`.
 */
import hospital1x from "@/assets/3d/hospital-720.webp";
import hospital2x from "@/assets/3d/hospital-1280.webp";
import stepRegistration1x from "@/assets/3d/step-registration-160.webp";
import stepRegistration2x from "@/assets/3d/step-registration-320.webp";
import stepAppointment1x from "@/assets/3d/step-appointment-160.webp";
import stepAppointment2x from "@/assets/3d/step-appointment-320.webp";
import stepConsultation1x from "@/assets/3d/step-consultation-160.webp";
import stepConsultation2x from "@/assets/3d/step-consultation-320.webp";
import stepDocumentation1x from "@/assets/3d/step-documentation-160.webp";
import stepDocumentation2x from "@/assets/3d/step-documentation-320.webp";
import stepBilling1x from "@/assets/3d/step-billing-160.webp";
import stepBilling2x from "@/assets/3d/step-billing-320.webp";
import stepReporting1x from "@/assets/3d/step-reporting-160.webp";
import stepReporting2x from "@/assets/3d/step-reporting-320.webp";
import teamAdministrators1x from "@/assets/3d/team-administrators-320.webp";
import teamAdministrators2x from "@/assets/3d/team-administrators-640.webp";
import teamClinicians1x from "@/assets/3d/team-clinicians-320.webp";
import teamClinicians2x from "@/assets/3d/team-clinicians-640.webp";
import teamFrontDesk1x from "@/assets/3d/team-front-desk-320.webp";
import teamFrontDesk2x from "@/assets/3d/team-front-desk-640.webp";
import teamFinance1x from "@/assets/3d/team-finance-320.webp";
import teamFinance2x from "@/assets/3d/team-finance-640.webp";
import floatCross1x from "@/assets/3d/float-cross-160.webp";
import floatCross2x from "@/assets/3d/float-cross-320.webp";
import floatCalendar1x from "@/assets/3d/float-calendar-160.webp";
import floatCalendar2x from "@/assets/3d/float-calendar-320.webp";
import floatPulse1x from "@/assets/3d/float-pulse-160.webp";
import floatPulse2x from "@/assets/3d/float-pulse-320.webp";
import abstractCluster1x from "@/assets/3d/abstract-cluster-320.webp";
import abstractCluster2x from "@/assets/3d/abstract-cluster-640.webp";
import securityRecords1x from "@/assets/3d/security-records-320.webp";
import securityRecords2x from "@/assets/3d/security-records-640.webp";
import aboutClinic1x from "@/assets/3d/about-clinic-320.webp";
import aboutClinic2x from "@/assets/3d/about-clinic-640.webp";
import secAccess1x from "@/assets/3d/sec-access-160.webp";
import secAccess2x from "@/assets/3d/sec-access-320.webp";
import secRoles1x from "@/assets/3d/sec-roles-160.webp";
import secRoles2x from "@/assets/3d/sec-roles-320.webp";
import secSecure1x from "@/assets/3d/sec-secure-160.webp";
import secSecure2x from "@/assets/3d/sec-secure-320.webp";
import secReliable1x from "@/assets/3d/sec-reliable-160.webp";
import secReliable2x from "@/assets/3d/sec-reliable-320.webp";
import secData1x from "@/assets/3d/sec-data-160.webp";
import secData2x from "@/assets/3d/sec-data-320.webp";
import valSimple1x from "@/assets/3d/val-simple-160.webp";
import valSimple2x from "@/assets/3d/val-simple-320.webp";
import valReliable1x from "@/assets/3d/val-reliable-160.webp";
import valReliable2x from "@/assets/3d/val-reliable-320.webp";
import valConnected1x from "@/assets/3d/val-connected-160.webp";
import valConnected2x from "@/assets/3d/val-connected-320.webp";
import valImprove1x from "@/assets/3d/val-improve-160.webp";
import valImprove2x from "@/assets/3d/val-improve-320.webp";
import faqAsk1x from "@/assets/3d/faq-ask-160.webp";
import faqAsk2x from "@/assets/3d/faq-ask-320.webp";
import wardDesk1x from "@/assets/3d/ward-desk-480.webp";
import wardDesk2x from "@/assets/3d/ward-desk-960.webp";
import abstractGlass1x from "@/assets/3d/abstract-glass-320.webp";
import abstractGlass2x from "@/assets/3d/abstract-glass-640.webp";
import featDepartments1x from "@/assets/3d/feat-departments-160.webp";
import featDepartments2x from "@/assets/3d/feat-departments-320.webp";
import bedOccupied1x from "@/assets/3d/bed-occupied-160.webp";
import bedOccupied2x from "@/assets/3d/bed-occupied-320.webp";
import bedDischarging1x from "@/assets/3d/bed-discharging-160.webp";
import bedDischarging2x from "@/assets/3d/bed-discharging-320.webp";
import bedCleaning1x from "@/assets/3d/bed-cleaning-160.webp";
import bedCleaning2x from "@/assets/3d/bed-cleaning-320.webp";
import bedAvailable1x from "@/assets/3d/bed-available-160.webp";
import bedAvailable2x from "@/assets/3d/bed-available-320.webp";
import wardEmergency1x from "@/assets/3d/ward-emergency-160.webp";
import wardEmergency2x from "@/assets/3d/ward-emergency-320.webp";
import wardIcu1x from "@/assets/3d/ward-icu-160.webp";
import wardIcu2x from "@/assets/3d/ward-icu-320.webp";
import wardGeneral1x from "@/assets/3d/ward-general-160.webp";
import wardGeneral2x from "@/assets/3d/ward-general-320.webp";
import type { BedStatus, WardId } from "@/content/bed-demo-data";
import type { ModuleId, SolutionId } from "@/content/site";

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
    src: hospital1x,
    src2x: hospital2x,
    width: 720,
    width2x: 1280,
    height: 480,
    alt: "Isometric model of a hospital floor with six connected rooms: reception, appointments, consulting, records, billing and reporting",
  },
  stepRegistration: {
    src: stepRegistration1x,
    src2x: stepRegistration2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Reception desk",
  },
  stepAppointment: {
    src: stepAppointment1x,
    src2x: stepAppointment2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Calendar and clock",
  },
  stepConsultation: {
    src: stepConsultation1x,
    src2x: stepConsultation2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Examination bed with a stethoscope",
  },
  stepDocumentation: {
    src: stepDocumentation1x,
    src2x: stepDocumentation2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Clipboard with a case sheet",
  },
  stepBilling: {
    src: stepBilling1x,
    src2x: stepBilling2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Payment terminal with a receipt",
  },
  stepReporting: {
    src: stepReporting1x,
    src2x: stepReporting2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Monitor showing a bar chart",
  },
  teamAdministrators: {
    src: teamAdministrators1x,
    src2x: teamAdministrators2x,
    width: 320,
    width2x: 640,
    height: 320,
    alt: "Control console with chart screens overlooking four department blocks",
  },
  teamClinicians: {
    src: teamClinicians1x,
    src2x: teamClinicians2x,
    width: 320,
    width2x: 640,
    height: 320,
    alt: "Clinical chart with a stethoscope",
  },
  teamFrontDesk: {
    src: teamFrontDesk1x,
    src2x: teamFrontDesk2x,
    width: 320,
    width2x: 640,
    height: 320,
    alt: "Reception counter with waiting chairs",
  },
  teamFinance: {
    src: teamFinance1x,
    src2x: teamFinance2x,
    width: 320,
    width2x: 640,
    height: 320,
    alt: "Payment terminal, invoices and a calculator",
  },
  floatCross: {
    src: floatCross1x,
    src2x: floatCross2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "",
  },
  floatCalendar: {
    src: floatCalendar1x,
    src2x: floatCalendar2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "",
  },
  floatPulse: {
    src: floatPulse1x,
    src2x: floatPulse2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "",
  },
  abstractCluster: {
    src: abstractCluster1x,
    src2x: abstractCluster2x,
    width: 320,
    width2x: 640,
    height: 320,
    alt: "",
  },
  securityRecords: {
    src: securityRecords1x,
    src2x: securityRecords2x,
    width: 320,
    width2x: 640,
    height: 320,
    alt: "",
  },
  aboutClinic: {
    src: aboutClinic1x,
    src2x: aboutClinic2x,
    width: 320,
    width2x: 640,
    height: 320,
    alt: "",
  },
  secAccess: {
    src: secAccess1x,
    src2x: secAccess2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Key on an access card",
  },
  secRoles: {
    src: secRoles1x,
    src2x: secRoles2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Three staff ID badges",
  },
  secSecure: {
    src: secSecure1x,
    src2x: secSecure2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Padlock in front of a patient record folder",
  },
  secReliable: {
    src: secReliable1x,
    src2x: secReliable2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Server with a circular arrow around its base",
  },
  secData: {
    src: secData1x,
    src2x: secData2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Stack of data cylinders with a shield",
  },
  valSimple: {
    src: valSimple1x,
    src2x: valSimple2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "A single sphere resting on a cube",
  },
  valReliable: {
    src: valReliable1x,
    src2x: valReliable2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Shield with a check mark",
  },
  valConnected: {
    src: valConnected1x,
    src2x: valConnected2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Three spheres linked together",
  },
  valImprove: {
    src: valImprove1x,
    src2x: valImprove2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Rising steps with an upward arrow",
  },
  faqAsk: {
    src: faqAsk1x,
    src2x: faqAsk2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "Speech bubble with a question mark",
  },
  wardDesk: {
    src: wardDesk1x,
    src2x: wardDesk2x,
    width: 480,
    width2x: 960,
    height: 443,
    alt: "Nurses' station with a monitor showing a board of bed tiles in four status colours, and a wall clock",
  },
  abstractGlass: {
    src: abstractGlass1x,
    src2x: abstractGlass2x,
    width: 320,
    width2x: 640,
    height: 320,
    alt: "",
  },
  bedOccupied: {
    src: bedOccupied1x,
    src2x: bedOccupied2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "",
  },
  bedDischarging: {
    src: bedDischarging1x,
    src2x: bedDischarging2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "",
  },
  bedCleaning: {
    src: bedCleaning1x,
    src2x: bedCleaning2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "",
  },
  bedAvailable: {
    src: bedAvailable1x,
    src2x: bedAvailable2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "",
  },
  wardEmergency: {
    src: wardEmergency1x,
    src2x: wardEmergency2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "",
  },
  wardIcu: {
    src: wardIcu1x,
    src2x: wardIcu2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "",
  },
  wardGeneral: {
    src: wardGeneral1x,
    src2x: wardGeneral2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "",
  },
  featDepartments: {
    src: featDepartments1x,
    src2x: featDepartments2x,
    width: 160,
    width2x: 320,
    height: 160,
    alt: "",
  },
} satisfies Record<string, Visual>;

/** One render per security point, in the order of `securityPoints`. */
export const securityVisuals: Visual[] = [
  visuals.secAccess,
  visuals.secRoles,
  visuals.secSecure,
  visuals.secReliable,
  visuals.secData,
];

/** One render per company value, in the order of `values`. */
export const valueVisuals: Visual[] = [
  visuals.valSimple,
  visuals.valReliable,
  visuals.valConnected,
  visuals.valImprove,
];

/** One render per visit step, in the order of `workflowSteps`. */
export const stepVisuals: Visual[] = [
  visuals.stepRegistration,
  visuals.stepAppointment,
  visuals.stepConsultation,
  visuals.stepDocumentation,
  visuals.stepBilling,
  visuals.stepReporting,
];

/** The bed demo: one render per bed status and one per ward. Decorative; the text names both. */
export const bedVisuals: Record<BedStatus, Visual> = {
  occupied: visuals.bedOccupied,
  discharging: visuals.bedDischarging,
  cleaning: visuals.bedCleaning,
  available: visuals.bedAvailable,
};

export const wardVisuals: Record<WardId, Visual> = {
  emergency: visuals.wardEmergency,
  icu: visuals.wardIcu,
  general: visuals.wardGeneral,
};

/** One render per platform module, for the navigation menus. */
export const moduleVisuals: Record<ModuleId, Visual> = {
  patients: visuals.stepRegistration,
  appointments: visuals.stepAppointment,
  clinical: visuals.stepConsultation,
  billing: visuals.stepBilling,
  departments: visuals.featDepartments,
  analytics: visuals.stepReporting,
};

export const teamVisuals: Record<SolutionId, Visual> = {
  administrators: visuals.teamAdministrators,
  clinicians: visuals.teamClinicians,
  "front-desk": visuals.teamFrontDesk,
  finance: visuals.teamFinance,
};
