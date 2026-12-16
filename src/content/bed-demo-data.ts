/** Illustrative sample data for the interactive bed management demo. Not real patients or staff. */

export type WardId = "emergency" | "icu" | "general";
export type ShiftId = "morning" | "evening" | "night";
export type BedStatus = "occupied" | "discharging" | "cleaning" | "available";

export type Bed = {
  id: string;
  ward: WardId;
  status: BedStatus;
  patient?: string;
  doctor?: string;
  /** How long ago the patient was admitted. */
  admitted?: string;
};

export type IncomingPatient = { name: string; doctor: string; from: string };

export const wards: { id: WardId; label: string }[] = [
  { id: "emergency", label: "Emergency" },
  { id: "icu", label: "Surgical ICU" },
  { id: "general", label: "General Inpatient" },
];

export const shifts: { id: ShiftId; label: string; hours: string }[] = [
  { id: "morning", label: "Morning", hours: "07:00 to 15:00" },
  { id: "evening", label: "Evening", hours: "15:00 to 23:00" },
  { id: "night", label: "Night", hours: "23:00 to 07:00" },
];

type Row = [id: string, status: BedStatus, patient?: string, doctor?: string, admitted?: string];

const rows: Record<WardId, Row[]> = {
  emergency: [
    ["E-01", "occupied", "Kiran Joshi", "Dr. Khan", "2 hours ago"],
    ["E-02", "occupied", "Sunita Reddy", "Dr. Bose", "5 hours ago"],
    ["E-03", "available"],
    ["E-04", "cleaning"],
    ["E-05", "occupied", "Dev Malhotra", "Dr. Khan", "40 minutes ago"],
    ["E-06", "discharging", "Isha Kapoor", "Dr. Bose", "9 hours ago"],
    ["E-07", "available"],
    ["E-08", "occupied", "Aarav Shah", "Dr. Khan", "3 hours ago"],
  ],
  icu: [
    ["S-01", "occupied", "Vikram Singh", "Dr. Menon", "3 days ago"],
    ["S-02", "occupied", "Lakshmi Pillai", "Dr. Rao", "1 day ago"],
    ["S-03", "occupied", "Harish Gupta", "Dr. Menon", "6 days ago"],
    ["S-04", "discharging", "Nisha Thomas", "Dr. Rao", "4 days ago"],
    ["S-05", "occupied", "Imran Qureshi", "Dr. Menon", "2 days ago"],
    ["S-06", "cleaning"],
    ["S-07", "available"],
    ["S-08", "occupied", "Geeta Bhatt", "Dr. Rao", "12 hours ago"],
  ],
  general: [
    ["G-01", "occupied", "Ananya Rao", "Dr. Iyer", "2 days ago"],
    ["G-02", "discharging", "Rahul Verma", "Dr. Iyer", "5 days ago"],
    ["G-03", "occupied", "Meera Nair", "Dr. Das", "1 day ago"],
    ["G-04", "occupied", "Arjun Patel", "Dr. Menon", "3 days ago"],
    ["G-05", "available"],
    ["G-06", "discharging", "Fatima Sheikh", "Dr. Das", "4 days ago"],
    ["G-07", "occupied", "Rohan Mehta", "Dr. Iyer", "6 hours ago"],
    ["G-08", "cleaning"],
    ["G-09", "occupied", "Kavya Menon", "Dr. Das", "2 days ago"],
    ["G-10", "occupied", "Sanjay Kulkarni", "Dr. Iyer", "7 days ago"],
    ["G-11", "available"],
    ["G-12", "occupied", "Pooja Desai", "Dr. Menon", "1 day ago"],
  ],
};

export const initialBeds: Bed[] = wards.flatMap(({ id: ward }) =>
  rows[ward].map(([id, status, patient, doctor, admitted]) => ({
    id,
    ward,
    status,
    ...(patient ? { patient } : {}),
    ...(doctor ? { doctor } : {}),
    ...(admitted ? { admitted } : {}),
  })),
);

export const initialIncoming: Record<WardId, IncomingPatient[]> = {
  emergency: [
    { name: "Tara Bhatia", doctor: "Dr. Khan", from: "Triage" },
    { name: "Manoj Pandey", doctor: "Dr. Bose", from: "Ambulance bay" },
    { name: "Leela Krishnan", doctor: "Dr. Khan", from: "Triage" },
  ],
  icu: [
    { name: "Suresh Naidu", doctor: "Dr. Menon", from: "Operating theatre" },
    { name: "Divya Chandra", doctor: "Dr. Rao", from: "Emergency" },
  ],
  general: [
    { name: "Farhan Ali", doctor: "Dr. Iyer", from: "Emergency" },
    { name: "Rekha Sinha", doctor: "Dr. Das", from: "Outpatient clinic" },
    { name: "Nikhil Saxena", doctor: "Dr. Menon", from: "Surgical ICU" },
  ],
};

export const rosters: Record<
  WardId,
  Record<ShiftId, { nurses: number; chargeNurse: string; consultant: string }>
> = {
  emergency: {
    morning: { nurses: 4, chargeNurse: "Sr. Mary Joseph", consultant: "Dr. A. Khan" },
    evening: { nurses: 4, chargeNurse: "Sr. Anita Paul", consultant: "Dr. T. Bose" },
    night: { nurses: 3, chargeNurse: "Sr. Reena Das", consultant: "Dr. T. Bose" },
  },
  icu: {
    morning: { nurses: 5, chargeNurse: "Sr. Latha Nair", consultant: "Dr. S. Menon" },
    evening: { nurses: 5, chargeNurse: "Sr. Shalini Roy", consultant: "Dr. V. Rao" },
    night: { nurses: 4, chargeNurse: "Sr. Bindu Thomas", consultant: "Dr. V. Rao" },
  },
  general: {
    morning: { nurses: 4, chargeNurse: "Sr. Deepa Varma", consultant: "Dr. R. Iyer" },
    evening: { nurses: 3, chargeNurse: "Sr. Jaya Kumar", consultant: "Dr. P. Das" },
    night: { nurses: 2, chargeNurse: "Sr. Usha Rani", consultant: "Dr. P. Das" },
  },
};
