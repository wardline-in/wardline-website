import {
  Activity,
  BarChart3,
  Building2,
  CalendarClock,
  ClipboardList,
  ClipboardPlus,
  FileText,
  KeyRound,
  LineChart,
  Lock,
  Receipt,
  ServerCog,
  ShieldCheck,
  Stethoscope,
  UserPlus,
  Users,
  UsersRound,
  Wallet,
  Database,
  ConciergeBell,
  type LucideIcon,
} from "lucide-react";

export const company = {
  name: "Wardline",
  tagline: "Healthcare operations, brought together.",
  description:
    "Connected healthcare technology that simplifies hospital operations, clinical workflows, and patient management.",
};

export type ModuleId =
  "patients" | "appointments" | "clinical" | "billing" | "departments" | "analytics";

export type PlatformModule = {
  id: ModuleId;
  title: string;
  summary: string;
  points: string[];
  detail: string;
  icon: LucideIcon;
};

/** Platform modules. `id` doubles as the section anchor on /platform. */
export const modules: PlatformModule[] = [
  {
    id: "patients",
    title: "Patient Management",
    summary: "One record for every patient, from first registration onward.",
    points: [
      "Centralized patient information",
      "Patient registration and profiles",
      "Patient journey visibility",
    ],
    detail:
      "Register a patient once and keep their profile, visits, and documents in one place. Every team sees the same record, and everyone can tell where a patient is in their journey.",
    icon: Users,
  },
  {
    id: "appointments",
    title: "Appointment Management",
    summary: "Schedules, availability, and queues in a single view.",
    points: ["Appointment scheduling", "Doctor availability", "Queue management"],
    detail:
      "Book against real doctor availability, manage walk-ins alongside scheduled visits, and keep the waiting queue visible to the front desk and the consulting room.",
    icon: CalendarClock,
  },
  {
    id: "clinical",
    title: "Clinical Operations",
    summary: "Documentation that follows the consultation, not the other way round.",
    points: ["Clinical documentation", "Case sheets and encounters", "Department workflows"],
    detail:
      "Clinicians open a case sheet with the patient's history already attached, record the encounter, and hand off to the next department without re-entering information.",
    icon: Stethoscope,
  },
  {
    id: "billing",
    title: "Billing and Finance",
    summary: "Charges, payments, and balances tied to each visit.",
    points: ["Billing workflows", "Payment tracking", "Financial visibility"],
    detail:
      "Bills are built from what happened during the visit. Finance teams track payments and outstanding balances, and management sees the financial picture without waiting for a spreadsheet.",
    icon: Receipt,
  },
  {
    id: "departments",
    title: "Department Management",
    summary: "Each department's workload, staff, and resources at a glance.",
    points: ["Department-level operations", "Staff coordination", "Resource visibility"],
    detail:
      "Give every department its own working view while keeping the whole hospital connected. See who is on duty, what is queued, and which resources are in use.",
    icon: Building2,
  },
  {
    id: "analytics",
    title: "Analytics and Reporting",
    summary: "Operational data turned into views management can act on.",
    points: ["Operational dashboards", "Performance insights", "Management reports"],
    detail:
      "Because every workflow runs on the same platform, reporting draws on one consistent set of data: visits, departments, billing, and trends over time.",
    icon: BarChart3,
  },
];

export type SolutionId = "administrators" | "clinicians" | "front-desk" | "finance";

export type Solution = {
  id: SolutionId;
  audience: string;
  heading: string;
  points: string[];
  intro: string;
  problems: { title: string; body: string }[];
  icon: LucideIcon;
};

/** Solutions by team. `id` doubles as the section anchor on /solutions. */
export const solutions: Solution[] = [
  {
    id: "administrators",
    audience: "Hospital Administrators",
    heading: "For hospital administrators",
    points: ["Operational visibility", "Department coordination", "Management reporting"],
    intro:
      "Running a hospital means answering questions that cut across departments. Wardline keeps those answers in one place.",
    problems: [
      {
        title: "Information scattered across departments",
        body: "A single operational view shows patient flow, department load, and activity across the organization.",
      },
      {
        title: "Coordination that depends on phone calls",
        body: "Departments work from shared, current information, so handoffs do not rely on chasing updates.",
      },
      {
        title: "Reports assembled by hand",
        body: "Management reports draw directly on day-to-day operational data instead of manual compilation.",
      },
    ],
    icon: Building2,
  },
  {
    id: "clinicians",
    audience: "Doctors and Clinicians",
    heading: "For doctors and clinicians",
    points: ["Clinical documentation", "Patient information", "Consultation workflows"],
    intro:
      "Time with patients is limited. Wardline is designed to keep documentation close to the consultation and out of its way.",
    problems: [
      {
        title: "Patient history that is hard to find",
        body: "Previous encounters, notes, and details open alongside the current case sheet.",
      },
      {
        title: "Documentation that interrupts care",
        body: "Structured case sheets follow the order of a consultation, so recording an encounter is part of the visit.",
      },
      {
        title: "Unclear queues and handoffs",
        body: "Clinicians see who is waiting and what comes next, and the following department sees what was done.",
      },
    ],
    icon: Stethoscope,
  },
  {
    id: "front-desk",
    audience: "Front Desk Teams",
    heading: "For front-desk teams",
    points: ["Patient registration", "Appointment scheduling", "Queue coordination"],
    intro:
      "The front desk sets the pace for the rest of the visit. Wardline gives it a fast, clear starting point.",
    problems: [
      {
        title: "Repeated data entry at registration",
        body: "Patients are registered once; returning patients are found and checked in from their existing profile.",
      },
      {
        title: "Booking without seeing availability",
        body: "Schedules show each doctor's availability, so appointments are booked into slots that exist.",
      },
      {
        title: "Crowded, unpredictable waiting areas",
        body: "A live queue shows who has arrived, who is with a doctor, and who is next.",
      },
    ],
    icon: ConciergeBell,
  },
  {
    id: "finance",
    audience: "Finance and Billing Teams",
    heading: "For finance teams",
    points: ["Billing workflows", "Payment records", "Financial operations"],
    intro:
      "Billing works best when it reflects what actually happened during a visit. Wardline connects the two.",
    problems: [
      {
        title: "Charges disconnected from care",
        body: "Bills are prepared from the services recorded during the visit, reducing missed or duplicated items.",
      },
      {
        title: "Payments tracked in separate records",
        body: "Payments and outstanding balances sit against each bill, with a clear record of what was received.",
      },
      {
        title: "Limited financial visibility",
        body: "Collections and pending amounts are visible by day and by department for finance and management.",
      },
    ],
    icon: Wallet,
  },
];

export const workflowSteps: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Patient Registration",
    body: "A patient profile is created or found.",
    icon: UserPlus,
  },
  {
    title: "Appointment",
    body: "A visit is booked with an available doctor.",
    icon: CalendarClock,
  },
  { title: "Consultation", body: "The clinician sees the patient and history.", icon: Stethoscope },
  {
    title: "Clinical Documentation",
    body: "The encounter is recorded on the case sheet.",
    icon: ClipboardPlus,
  },
  { title: "Billing", body: "Charges and payments follow from the visit.", icon: Receipt },
  { title: "Reporting", body: "Activity feeds management reporting.", icon: LineChart },
];

export const positioning: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Connected operations",
    body: "Departments, teams, and records work from the same platform instead of separate systems.",
    icon: Activity,
  },
  {
    title: "Simplified workflows",
    body: "Everyday tasks follow the way hospital work actually moves, with fewer steps in between.",
    icon: ClipboardList,
  },
  {
    title: "Better visibility",
    body: "Managers and teams can see what is happening across operations as it happens.",
    icon: LineChart,
  },
];

export const securityPoints: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Controlled access",
    body: "People see the parts of the platform their work requires.",
    icon: KeyRound,
  },
  {
    title: "Role-based workflows",
    body: "Screens and actions are organized around each role's responsibilities.",
    icon: UsersRound,
  },
  {
    title: "Secure information handling",
    body: "Patient and operational information is treated as sensitive throughout the platform.",
    icon: Lock,
  },
  {
    title: "Operational reliability",
    body: "Designed for the continuous, day-to-day pace of healthcare operations.",
    icon: ServerCog,
  },
  {
    title: "Responsible data management",
    body: "Clear handling of the records healthcare organizations are entrusted with.",
    icon: Database,
  },
];

export const values: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Simplicity",
    body: "Healthcare is complex enough. Software should reduce steps, not add them.",
    icon: FileText,
  },
  {
    title: "Reliability",
    body: "Hospitals do not pause. The tools they depend on should be dependable.",
    icon: ShieldCheck,
  },
  {
    title: "Connected thinking",
    body: "We design for how departments work together, not for one screen at a time.",
    icon: Activity,
  },
  {
    title: "Continuous improvement",
    body: "We keep refining the platform as we learn from the people who use it.",
    icon: LineChart,
  },
];

/** Official Wardline profiles, shown in the footer, on Contact and beside the leadership profile. */
export type SocialLabel = "LinkedIn" | "Instagram" | "YouTube" | "X" | "Facebook";

export const socialLinks: { label: SocialLabel; href: string }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/ward-line/" },
  { label: "Instagram", href: "https://www.instagram.com/wardline.in/" },
  { label: "YouTube", href: "https://www.youtube.com/@wardline_in" },
  { label: "X", href: "https://x.com/wardline_in" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61597532369630" },
];

/** Official website and email. */
export const contactDetails = {
  website: { label: "wardline.in", href: "https://wardline.in" },
  email: "wardlin.in@gmail.com",
};

/**
 * Leadership profile on /about. `name` is a placeholder until the official name is provided.
 * Do not add qualifications, specializations, employment history or achievements without a source.
 */
export const founder = {
  name: "Dr. [Full name]",
  namePending: true,
  designation: "Doctor & Chief Executive Officer, Wardline",
  intro: [
    "As Doctor and Chief Executive Officer, he leads Wardline and sets the direction for the platform: bringing registration, scheduling, clinical documentation, billing, and reporting together as one connected system.",
    "His role is to keep what Wardline builds close to the everyday work of healthcare teams, so that the operations behind patient care become simpler to run and easier to see.",
  ],
};
