/** Illustrative sample data for product previews. Not real patients, staff, or figures. */

export const stats = [
  { label: "Patients today", value: "248", note: "62 new registrations" },
  { label: "Appointments", value: "132", note: "18 remaining" },
  { label: "In consultation", value: "21", note: "Across 9 departments" },
  { label: "Active in-patients", value: "86", note: "9 awaiting a bed" },
] as const;

export const visitsThisWeek = [164, 182, 176, 205, 221, 198, 248];
export const visitsLastWeek = [150, 171, 168, 180, 196, 190, 204];
export const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export type Tone = "primary" | "warning" | "info" | "muted" | "destructive";

export const schedule: {
  time: string;
  patient: string;
  doctor: string;
  dept: string;
  status: string;
  tone: Tone;
}[] = [
  {
    time: "09:00",
    patient: "Ananya Rao",
    doctor: "Dr. Menon",
    dept: "Cardiology",
    status: "Completed",
    tone: "muted",
  },
  {
    time: "09:30",
    patient: "Rahul Verma",
    doctor: "Dr. Iyer",
    dept: "Orthopedics",
    status: "In consultation",
    tone: "primary",
  },
  {
    time: "10:00",
    patient: "Meera Nair",
    doctor: "Dr. Khan",
    dept: "General Medicine",
    status: "Waiting",
    tone: "warning",
  },
  {
    time: "10:15",
    patient: "Arjun Patel",
    doctor: "Dr. Menon",
    dept: "Cardiology",
    status: "Checked in",
    tone: "info",
  },
  {
    time: "10:45",
    patient: "Fatima Sheikh",
    doctor: "Dr. Das",
    dept: "Pediatrics",
    status: "Scheduled",
    tone: "muted",
  },
];

export const activity: {
  patient: string;
  id: string;
  event: string;
  dept: string;
  time: string;
  status: string;
  tone: Tone;
}[] = [
  {
    patient: "Ananya Rao",
    id: "WL-10482",
    event: "Consultation completed",
    dept: "Cardiology",
    time: "09:24",
    status: "Billing",
    tone: "info",
  },
  {
    patient: "Rahul Verma",
    id: "WL-10477",
    event: "Case sheet updated",
    dept: "Orthopedics",
    time: "09:41",
    status: "In consultation",
    tone: "primary",
  },
  {
    patient: "Meera Nair",
    id: "WL-10491",
    event: "Checked in",
    dept: "General Medicine",
    time: "09:52",
    status: "Waiting",
    tone: "warning",
  },
  {
    patient: "Vikram Singh",
    id: "WL-10466",
    event: "Payment received",
    dept: "Radiology",
    time: "09:58",
    status: "Closed",
    tone: "muted",
  },
  {
    patient: "Lakshmi Pillai",
    id: "WL-10493",
    event: "Registered",
    dept: "Front desk",
    time: "10:03",
    status: "New",
    tone: "primary",
  },
];

export const departments = [
  { name: "General Medicine", patients: 58, load: 82, active: 12 },
  { name: "Cardiology", patients: 34, load: 64, active: 8 },
  { name: "Orthopedics", patients: 29, load: 55, active: 7 },
  { name: "Pediatrics", patients: 41, load: 71, active: 9 },
  { name: "Radiology", patients: 22, load: 40, active: 5 },
  { name: "Emergency", patients: 17, load: 48, active: 11 },
];

export const doctors: { name: string; dept: string; status: string; tone: Tone }[] = [
  { name: "Dr. S. Menon", dept: "Cardiology", status: "Scheduled", tone: "primary" },
  { name: "Dr. R. Iyer", dept: "Orthopedics", status: "In consultation", tone: "warning" },
  { name: "Dr. A. Khan", dept: "General Medicine", status: "Scheduled", tone: "primary" },
  { name: "Dr. P. Das", dept: "Pediatrics", status: "Scheduled", tone: "primary" },
];

export const patients: {
  name: string;
  id: string;
  meta: string;
  dept: string;
  status: string;
  tone: Tone;
}[] = [
  {
    name: "Ananya Rao",
    id: "WL-10482",
    meta: "34 · F",
    dept: "Cardiology",
    status: "Billing",
    tone: "info",
  },
  {
    name: "Rahul Verma",
    id: "WL-10477",
    meta: "46 · M",
    dept: "Orthopedics",
    status: "In consultation",
    tone: "primary",
  },
  {
    name: "Meera Nair",
    id: "WL-10491",
    meta: "29 · F",
    dept: "General Medicine",
    status: "Waiting",
    tone: "warning",
  },
  {
    name: "Arjun Patel",
    id: "WL-10488",
    meta: "61 · M",
    dept: "Cardiology",
    status: "Checked in",
    tone: "info",
  },
  {
    name: "Fatima Sheikh",
    id: "WL-10495",
    meta: "7 · F",
    dept: "Pediatrics",
    status: "Scheduled",
    tone: "muted",
  },
  {
    name: "Vikram Singh",
    id: "WL-10466",
    meta: "52 · M",
    dept: "Radiology",
    status: "Closed",
    tone: "muted",
  },
  {
    name: "Lakshmi Pillai",
    id: "WL-10493",
    meta: "68 · F",
    dept: "General Medicine",
    status: "New",
    tone: "primary",
  },
];

export const journey = [
  { step: "Registered", detail: "Front desk · 09:12", done: true },
  { step: "Appointment", detail: "Dr. Iyer · 09:30", done: true },
  { step: "Consultation", detail: "Orthopedics · in progress", done: true },
  { step: "Documentation", detail: "Case sheet open", done: false },
  { step: "Billing", detail: "Pending", done: false },
];

export const invoices: {
  no: string;
  patient: string;
  items: string;
  amount: string;
  status: string;
  tone: Tone;
}[] = [
  {
    no: "INV-2291",
    patient: "Ananya Rao",
    items: "Consultation, ECG",
    amount: "₹2,400",
    status: "Paid",
    tone: "primary",
  },
  {
    no: "INV-2292",
    patient: "Vikram Singh",
    items: "X-ray, Consultation",
    amount: "₹1,850",
    status: "Paid",
    tone: "primary",
  },
  {
    no: "INV-2293",
    patient: "Rahul Verma",
    items: "Consultation",
    amount: "₹800",
    status: "Draft",
    tone: "muted",
  },
  {
    no: "INV-2294",
    patient: "Arjun Patel",
    items: "Consultation, Lab panel",
    amount: "₹3,150",
    status: "Partially paid",
    tone: "warning",
  },
  {
    no: "INV-2295",
    patient: "Meera Nair",
    items: "Consultation",
    amount: "₹800",
    status: "Unpaid",
    tone: "destructive",
  },
  {
    no: "INV-2296",
    patient: "Lakshmi Pillai",
    items: "Registration",
    amount: "₹200",
    status: "Paid",
    tone: "primary",
  },
];

export const collections = [42, 58, 51, 66, 73, 61, 79];

export const reports = [
  { name: "Daily operations summary", scope: "All departments", updated: "Today" },
  { name: "Department activity", scope: "By department", updated: "Today" },
  { name: "Collections and outstanding", scope: "Finance", updated: "Yesterday" },
  { name: "Appointment utilization", scope: "By doctor", updated: "This week" },
];

/** Appointment calendar: one column per doctor, slots by half-hour row index. */
export const calendar: {
  doctor: string;
  dept: string;
  slots: { row: number; span: number; patient: string; tone: Tone }[];
}[] = [
  {
    doctor: "Dr. Menon",
    dept: "Cardiology",
    slots: [
      { row: 0, span: 1, patient: "Ananya Rao", tone: "muted" },
      { row: 2, span: 2, patient: "Arjun Patel", tone: "info" },
      { row: 5, span: 1, patient: "Kiran Joshi", tone: "muted" },
    ],
  },
  {
    doctor: "Dr. Iyer",
    dept: "Orthopedics",
    slots: [
      { row: 1, span: 2, patient: "Rahul Verma", tone: "primary" },
      { row: 4, span: 1, patient: "Sunita Reddy", tone: "muted" },
    ],
  },
  {
    doctor: "Dr. Khan",
    dept: "General Medicine",
    slots: [
      { row: 0, span: 1, patient: "Dev Malhotra", tone: "muted" },
      { row: 2, span: 1, patient: "Meera Nair", tone: "warning" },
      { row: 3, span: 2, patient: "Lakshmi Pillai", tone: "muted" },
    ],
  },
  {
    doctor: "Dr. Das",
    dept: "Pediatrics",
    slots: [
      { row: 1, span: 1, patient: "Isha Kapoor", tone: "muted" },
      { row: 3, span: 1, patient: "Fatima Sheikh", tone: "muted" },
      { row: 5, span: 1, patient: "Aarav Shah", tone: "muted" },
    ],
  },
];

export const calendarTimes = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"];

export const queue = [
  { token: "A-14", patient: "Meera Nair", wait: "12 min", doctor: "Dr. Khan" },
  { token: "A-15", patient: "Arjun Patel", wait: "8 min", doctor: "Dr. Menon" },
  { token: "A-16", patient: "Fatima Sheikh", wait: "3 min", doctor: "Dr. Das" },
];

export const vitals = [
  { label: "Blood pressure", value: "128/82", unit: "mmHg" },
  { label: "Pulse", value: "76", unit: "bpm" },
  { label: "Temperature", value: "98.4", unit: "°F" },
  { label: "SpO₂", value: "98", unit: "%" },
];

export const encounters = [
  { date: "Today", title: "Follow-up consultation", by: "Dr. Iyer · Orthopedics" },
  { date: "12 Nov", title: "X-ray, left knee", by: "Radiology" },
  { date: "02 Nov", title: "Initial consultation", by: "Dr. Iyer · Orthopedics" },
];
