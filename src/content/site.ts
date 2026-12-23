import {
  Activity,
  BarChart3,
  Building2,
  CalendarClock,
  ClipboardList,
  ClipboardPlus,
  Layers3,
  LineChart,
  Mail,
  ReceiptIndianRupee,
  Stethoscope,
  UserPlus,
  Users,
  UsersRound,
  Wallet,
  ConciergeBell,
  type LucideIcon,
} from "lucide-react";

import type { ScreenId } from "@/components/dashboard/ScreenPreview";

export const company = {
  name: "Wardline",
  tagline: "Healthcare operations, brought together.",
  /** The one definition of Wardline: hero, footer, FAQ and Organization data. Use it word for word elsewhere. */
  description:
    "Wardline builds healthcare software for hospitals in India. Its hospital management system, Wardline HMS, connects registration, appointments, clinical records, billing and reporting.",
};

/** The hospital product, as described to search engines (src/lib/structured-data.ts). */
export const hms = {
  name: "Wardline HMS",
  description:
    "Cloud-based hospital management software that connects patient registration, appointments, clinical records, billing, departments and reporting.",
};

/** Copy for /demo, the full-page bed demo. Its guided tasks come from `guides` in lib/bed-demo. */
export const demoPage = {
  eyebrow: "Interactive demo",
  title: "Run a ward for a minute.",
  lead: "Select a bed, move it through discharge and cleaning, and admit the next patient. The counters and staffing ratio follow every change.",
  note: "Interactive demo with illustrative data. Nothing you do here is saved.",
  tryTitle: "Three ways into the ward.",
  shiftTip: {
    title: "Change the shift",
    summary:
      "Switch between morning, evening and night to see the nurses on duty and the staffing ratio change.",
  },
};

/** Copy for the header's Platform and Solutions menus. */
export const navigation = {
  platform: { intro: "How the Wardline platform fits together", overview: "Platform overview" },
  solutions: { intro: "Wardline for every healthcare team", overview: "All solutions" },
  demo: { navLabel: "Try it" },
};

export type ModuleId =
  "patients" | "appointments" | "clinical" | "billing" | "departments" | "analytics";

export type PlatformModule = {
  id: ModuleId;
  title: string;
  summary: string;
  points: string[];
  detail: string;
  /** The operational problem the module addresses. */
  problem: string;
  /** What staff and management get from it. */
  value: string;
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
    problem:
      "Patient details get re-entered at every desk, and nobody is sure which copy is current.",
    value:
      "Front-desk staff register without retyping, clinicians open a complete profile, and managers can see where each patient is.",
    icon: Users,
  },
  {
    id: "appointments",
    title: "Appointment Management",
    summary: "Schedules, doctor timetables, and queues in a single view.",
    points: ["Appointment scheduling", "Doctor schedules", "Queue management"],
    detail:
      "Schedule appointments against each doctor's recorded timetable, manage walk-ins alongside scheduled visits, and keep the waiting queue visible to the front desk and the consulting room.",
    problem:
      "Bookings are made without sight of each doctor's schedule, and the waiting queue lives in someone's head.",
    value:
      "Reception books into scheduled slots, doctors see their day, and the queue is visible to everyone who needs it.",
    icon: CalendarClock,
  },
  {
    id: "clinical",
    title: "Clinical Operations",
    summary: "Documentation that follows the consultation, not the other way round.",
    points: ["Clinical documentation", "Case sheets and encounters", "Department workflows"],
    detail:
      "Clinicians open a case sheet with the patient's history already attached, record the encounter, and hand off to the next department without re-entering information.",
    problem:
      "Notes are written apart from the patient's history, then repeated for the next department.",
    value:
      "Clinicians record the encounter as part of the visit, and the next team sees what was done without asking.",
    icon: Stethoscope,
  },
  {
    id: "billing",
    title: "Billing and Finance",
    summary: "Charges, payments, and balances tied to each visit.",
    points: ["Billing workflows", "Payment tracking", "Financial visibility"],
    detail:
      "Bills are built from what happened during the visit. Finance teams track payments and outstanding balances, and management sees the financial picture without waiting for a spreadsheet.",
    problem:
      "Bills are prepared separately from care, so items are missed or entered twice, and payments sit in another record.",
    value:
      "Billing staff prepare bills from the visit, finance tracks payments and balances, and management sees collections.",
    icon: ReceiptIndianRupee,
  },
  {
    id: "departments",
    title: "Department Management",
    summary: "Each department's patients and workload at a glance.",
    points: ["Department-level operations", "Handoffs between departments", "Workload visibility"],
    detail:
      "Give every department its own working view while keeping the whole hospital connected. See which patients are with each department, what is queued, and how busy the day is.",
    problem:
      "Each department keeps its own list, so its workload is invisible to anyone outside it.",
    value:
      "Department heads see their workload, and administrators compare activity across the hospital.",
    icon: Building2,
  },
  {
    id: "analytics",
    title: "Analytics and Reporting",
    summary: "Operational data turned into views management can act on.",
    points: ["Operational dashboards", "Performance insights", "Management reports"],
    detail:
      "Because every workflow runs on the same platform, reporting draws on one consistent set of data: visits, departments, billing, and trends over time.",
    problem: "Reports are compiled by hand from several places, so they arrive late and disagree.",
    value:
      "Management reads visits, department activity, and collections from one consistent source.",
    icon: BarChart3,
  },
];

export type SolutionId = "administrators" | "clinicians" | "front-desk" | "finance";

export type Solution = {
  id: SolutionId;
  audience: string;
  heading: string;
  /** One line for the navigation menu. */
  summary: string;
  points: string[];
  intro: string;
  /** Each problem names the product screen that answers it. */
  problems: { title: string; body: string; screen: ScreenId }[];
  /** Indexes into `workflowSteps` where this team does its work. */
  steps: number[];
  /** One line on the team's place in a visit. */
  /** Whether the team supervises the steps it is marked on or carries them out. */
  involvement: "oversight" | "operational";
  icon: LucideIcon;
};

/** Solutions by team. `id` doubles as the section anchor on /solutions. */
export const solutions: Solution[] = [
  {
    id: "administrators",
    audience: "Hospital Administrators",
    heading: "For hospital administrators",
    summary: "Answers that cut across departments, in one place.",
    points: ["Operational visibility", "Department coordination", "Management reporting"],
    intro:
      "Running a hospital means answering questions that cut across departments. Wardline keeps those answers in one place.",
    problems: [
      {
        title: "Information scattered across departments",
        body: "A single operational view shows patient flow, department load, and activity across the organization.",
        screen: "overview",
      },
      {
        title: "Coordination that depends on phone calls",
        body: "Departments work from shared information, so handoffs do not rely on chasing updates.",
        screen: "departments",
      },
      {
        title: "Reports assembled by hand",
        body: "Management reports draw directly on day-to-day operational data instead of manual compilation.",
        screen: "analytics",
      },
    ],
    steps: [0, 1, 2, 3, 4, 5],
    involvement: "oversight",
    icon: Building2,
  },
  {
    id: "clinicians",
    audience: "Doctors and Clinicians",
    heading: "For doctors and clinicians",
    summary: "Documentation that stays close to the consultation.",
    points: ["Clinical documentation", "Patient information", "Consultation workflows"],
    intro:
      "Time with patients is limited. Wardline is designed to keep documentation close to the consultation and out of its way.",
    problems: [
      {
        title: "Patient history that is hard to find",
        body: "Previous encounters, notes, and details open alongside the current case sheet.",
        screen: "clinical",
      },
      {
        title: "Documentation that interrupts care",
        body: "Structured case sheets follow the order of a consultation, so recording an encounter is part of the visit.",
        screen: "clinical",
      },
      {
        title: "Unclear queues and handoffs",
        body: "Clinicians see who is waiting and what comes next, and the following department sees what was done.",
        screen: "appointments",
      },
    ],
    steps: [2, 3],
    involvement: "operational",
    icon: Stethoscope,
  },
  {
    id: "front-desk",
    audience: "Front Desk Teams",
    heading: "For front-desk teams",
    summary: "A fast, clear starting point for every visit.",
    points: ["Patient registration", "Appointment scheduling", "Queue coordination"],
    intro:
      "The front desk sets the pace for the rest of the visit. Wardline gives it a fast, clear starting point.",
    problems: [
      {
        title: "Repeated data entry at registration",
        body: "Patients are registered once; returning patients are found and checked in from their existing profile.",
        screen: "patients",
      },
      {
        title: "Booking without seeing the schedule",
        body: "Schedules show each doctor's recorded slots, so appointments are booked into the timetable.",
        screen: "appointments",
      },
      {
        title: "Crowded, unpredictable waiting areas",
        body: "The queue view lists who has arrived, who is with a doctor, and who is next, as recorded at the desk.",
        screen: "appointments",
      },
    ],
    steps: [0, 1],
    involvement: "operational",
    icon: ConciergeBell,
  },
  {
    id: "finance",
    audience: "Finance and Billing Teams",
    heading: "For finance teams",
    summary: "Bills that reflect what happened during the visit.",
    points: ["Billing workflows", "Payment records", "Financial operations"],
    intro:
      "Billing works best when it reflects what actually happened during a visit. Wardline connects the two.",
    problems: [
      {
        title: "Charges disconnected from care",
        body: "Bills are prepared from the services recorded during the visit, reducing missed or duplicated items.",
        screen: "billing",
      },
      {
        title: "Payments tracked in separate records",
        body: "Payments and outstanding balances sit against each bill, with a clear record of what was received.",
        screen: "billing",
      },
      {
        title: "Limited financial visibility",
        body: "Collections and pending amounts are visible by day and by department for finance and management.",
        screen: "analytics",
      },
    ],
    steps: [4, 5],
    involvement: "operational",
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
    body: "A visit is scheduled with a doctor.",
    icon: CalendarClock,
  },
  { title: "Consultation", body: "The clinician sees the patient and history.", icon: Stethoscope },
  {
    title: "Clinical Documentation",
    body: "The encounter is recorded on the case sheet.",
    icon: ClipboardPlus,
  },
  {
    title: "Billing",
    body: "Charges and payments follow from the visit.",
    icon: ReceiptIndianRupee,
  },
  { title: "Reporting", body: "Activity feeds management reporting.", icon: LineChart },
];

export const positioning: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Connected operations",
    body: "Departments, teams, and records on one platform, not separate systems.",
    icon: Activity,
  },
  {
    title: "Simplified workflows",
    body: "Tasks follow how hospital work really moves, with fewer steps.",
    icon: ClipboardList,
  },
  {
    title: "Better visibility",
    body: "See what is happening across the hospital, as it happens.",
    icon: LineChart,
  },
];

export const securityPoints: { title: string; body: string }[] = [
  {
    title: "Controlled access",
    body: "People see the parts of the platform their work requires.",
  },
  {
    title: "Role-based workflows",
    body: "Screens and actions are organized around each role's responsibilities.",
  },
  {
    title: "Secure information handling",
    body: "Patient and operational information is treated as sensitive throughout the platform.",
  },
  {
    title: "Operational reliability",
    body: "Designed for the continuous, day-to-day pace of healthcare operations.",
  },
  {
    title: "Responsible data management",
    body: "Clear handling of the records healthcare organizations are entrusted with.",
  },
];

export const values: { title: string; body: string }[] = [
  {
    title: "Simplicity",
    body: "Every task should take fewer steps, not more. Healthcare is complex enough without software adding to it.",
  },
  {
    title: "Reliability",
    body: "Hospitals do not pause, so the tools behind patient care have to be dependable through every shift.",
  },
  {
    title: "Connected thinking",
    body: "We design for how work passes between departments, not for one screen at a time.",
  },
  {
    title: "Continuous improvement",
    body: "We keep refining Wardline as we learn more about how healthcare teams actually work.",
  },
];

/** Section copy for /about. The founder profile is `founder`; the values list is `values`. */
export const aboutPage = {
  work: {
    eyebrow: "What we work on",
    title: "The operational side of healthcare.",
    lead: "Wardline is a platform for healthcare operations. Registration, appointments, clinical documentation, billing, departments, and reporting are built as parts of one system, so each step of a visit starts from what the last one recorded.",
  },
  purpose: {
    eyebrow: "Mission and vision",
    title: "Why Wardline exists.",
    mission:
      "Make healthcare operations simpler, more connected, and easier to access for every team that runs them.",
    vision:
      "Healthcare organizations that run with clarity, with every team working from the same current information.",
  },
  values: {
    eyebrow: "Values",
    title: "How we build.",
    lead: "Four principles we apply to every screen and workflow in Wardline.",
  },
};

/** Official Wardline profiles, shown in the footer, on Contact and beside the leadership profile. */
export type SocialLabel = "LinkedIn" | "Instagram" | "YouTube" | "X" | "Facebook";

export const socialLinks: { label: SocialLabel; href: string }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/wardline-in/" },
  { label: "Instagram", href: "https://www.instagram.com/wardline.in/" },
  { label: "YouTube", href: "https://www.youtube.com/@wardline_in" },
  { label: "X", href: "https://x.com/wardline_in" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61597532369630" },
];

/** Official website and email. The address is a link target only; pages show `emailLabel`. */
export const contactDetails = {
  website: { label: "wardline.in", href: "https://wardline.in" },
  email: "wardline.in@gmail.com",
  emailLabel: "Email Wardline",
};

/**
 * Leadership profile on /about.
 * Do not add qualifications, specializations, employment history or achievements without a source.
 */
export const founder = {
  name: "Suresh Kumar",
  designation: "Naturopathy Doctor & Chief Executive Officer, Wardline",
  intro: [
    "A naturopathy doctor and Chief Executive Officer of Wardline, he leads the company and sets the direction for the platform: bringing registration, scheduling, clinical documentation, billing, and reporting together as one connected system.",
    "His role is to keep what Wardline builds close to the everyday work of healthcare teams, so that the operations behind patient care become simpler to run and easier to see.",
  ],
};

export type Faq = {
  question: string;
  answer: string;
  points?: string[];
  link?: { label: string; to: "/demo" | "/contact" | "/platform" };
};

/** Home page FAQ. Answers state only what the company has confirmed. */
export const faqs: Faq[] = [
  {
    question: "What is Wardline?",
    answer: `${company.description} It is cloud-based.`,
  },
  {
    question: "Who is it for?",
    answer:
      "Hospitals and healthcare organizations. Administrators, doctors, front desk, and finance teams each get a view built around their work.",
  },
  {
    question: "What does the platform include?",
    answer: `Six connected modules: ${modules
      .map((m) => m.title)
      .join(", ")
      .replace(/, ([^,]*)$/, ", and $1")}.`,
    link: { label: "See the platform", to: "/platform" },
  },
  {
    question: "Is it cloud-based or installed on our servers?",
    answer: "Wardline is cloud-based, so every department works from the same system.",
  },
  {
    question: "Can we move data from our current system?",
    answer:
      "Data migration is assessed case by case, based on the system and records you use today.",
  },
  {
    question: "How is patient information protected?",
    answer:
      "Access follows each person's role, so people see only the parts of the platform their work requires. Patient and operational information is treated as sensitive throughout.",
  },
  {
    question: "Do you train our staff?",
    answer: "Yes. Training and support include:",
    points: [
      "Initial staff onboarding and training.",
      "Role-specific training for administrators, doctors, and front desk staff.",
      "Post-go-live assistance.",
    ],
  },
  {
    question: "How is Wardline priced?",
    answer: "Contact our team for pricing tailored to your hospital's operational requirements.",
    link: { label: "Contact us", to: "/contact" },
  },
  {
    question: "Can I try it before booking a demo?",
    answer: "Yes. The bed demo lets you run a ward for a minute in your browser, with no sign-up.",
    link: { label: "Try the bed demo", to: "/demo" },
  },
];

/** Platform page: how a hospital is brought onto Wardline, in order. Confirmed by the company. */
export const onboardingSteps: { title: string; body: string }[] = [
  {
    title: "Staff onboarding and training",
    body: "Your teams are onboarded and trained on Wardline before it goes live.",
  },
  {
    title: "Role-specific training",
    body: "Administrators, doctors, and front desk staff each learn the parts of the platform their work uses.",
  },
  {
    title: "Post-go-live assistance",
    body: "Assistance continues after Wardline goes live, as your teams settle into it.",
  },
];

/** Copy for the 404 page (`notFoundComponent` in src/routes/__root.tsx). */
export const notFoundPage = {
  eyebrow: "Error 404",
  title: "We couldn't find that page.",
  lead: "The link may be out of date, or the address may have a typo. You can head back home or pick up from one of the pages below.",
  linksHeading: "Where to next",
  links: [
    {
      to: "/platform",
      title: "Platform",
      body: "Six connected modules, from registration to reporting.",
      icon: Layers3,
    },
    {
      to: "/solutions",
      title: "Solutions",
      body: "How Wardline supports each team across a patient visit.",
      icon: UsersRound,
    },
    {
      to: "/about",
      title: "About",
      body: "Who builds Wardline, and why.",
      icon: Building2,
    },
    {
      to: "/contact",
      title: "Contact",
      body: "Book a demo or send us a question.",
      icon: Mail,
    },
  ],
} as const;
