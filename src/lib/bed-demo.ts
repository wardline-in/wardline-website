import {
  initialBeds,
  initialIncoming,
  type Bed,
  type BedStatus,
  type IncomingPatient,
  type ShiftId,
  type WardId,
} from "@/content/bed-demo-data";

export type GuideId = "admit" | "discharge";

/** One bed move, newest first in `BedDemoState.log`. `patient` is who was in, or entered, the bed. */
export type LogEntry = {
  id: number;
  bedId: string;
  ward: WardId;
  from: BedStatus;
  to: BedStatus;
  patient?: string;
};

/** What Undo restores: the beds and everything derived from the last move. */
type Snapshot = Pick<BedDemoState, "beds" | "incoming" | "last" | "log" | "selected">;

export const LOG_LIMIT = 5;
const HISTORY_LIMIT = 20;

export type BedDemoState = {
  ward: WardId;
  shift: ShiftId;
  beds: Bed[];
  incoming: Record<WardId, IncomingPatient[]>;
  selected: string | null;
  /** The most recent bed change, for the status message and guided steps. */
  last: { bedId: string; from: BedStatus; to: BedStatus } | null;
  guide: { id: GuideId; step: number } | null;
  log: LogEntry[];
  history: Snapshot[];
  /** Counts moves and undos; a new value marks a fresh change for the animations. */
  moves: number;
  /** Set by Undo: the bed that went back, and the status it went back to. */
  undid: { bedId: string; status: BedStatus } | null;
};

export type BedDemoAction =
  | { type: "ward"; ward: WardId }
  | { type: "shift"; shift: ShiftId }
  | { type: "select"; bedId: string }
  | { type: "advance"; bedId: string }
  | { type: "guide"; id: GuideId }
  | { type: "endGuide" }
  | { type: "undo" }
  | { type: "reset" };

export const statusLabel: Record<BedStatus, string> = {
  occupied: "Occupied",
  discharging: "Discharging",
  cleaning: "Cleaning",
  available: "Available",
};

/** The action offered for a bed in each status, in the order a bed moves through them. */
export const nextAction: Record<BedStatus, { label: string; to: BedStatus }> = {
  occupied: { label: "Mark discharging", to: "discharging" },
  discharging: { label: "Request sanitization", to: "cleaning" },
  cleaning: { label: "Mark bed ready", to: "available" },
  available: { label: "Admit incoming patient", to: "occupied" },
};

export const statusOrder: BedStatus[] = ["occupied", "discharging", "cleaning", "available"];

export function initialState(): BedDemoState {
  return {
    ward: "general",
    shift: "morning",
    beds: initialBeds,
    incoming: initialIncoming,
    selected: null,
    last: null,
    guide: null,
    log: [],
    history: [],
    moves: 0,
    undid: null,
  };
}

export function selectedBed(state: BedDemoState): Bed | undefined {
  return state.beds.find((b) => b.id === state.selected);
}

/** Live counters for one ward. Occupancy counts every bed that still holds a patient. */
export function wardSummary(beds: Bed[], ward: WardId) {
  const inWard = beds.filter((b) => b.ward === ward);
  const count = (s: BedStatus) => inWard.filter((b) => b.status === s).length;
  const patients = count("occupied") + count("discharging");
  return {
    total: inWard.length,
    patients,
    occupancy: inWard.length ? Math.round((patients / inWard.length) * 100) : 0,
    discharging: count("discharging"),
    cleaning: count("cleaning"),
    available: count("available"),
  };
}

/** Moves a bed to its next status. Admitting takes the first incoming patient for that ward. */
function advanceBed(state: BedDemoState, bedId: string): BedDemoState {
  const bed = state.beds.find((b) => b.id === bedId);
  if (!bed) return state;
  const to = nextAction[bed.status].to;
  let next: Bed;
  let incoming = state.incoming;

  if (bed.status === "available") {
    const [patient, ...rest] = state.incoming[bed.ward];
    if (!patient) return state;
    next = {
      id: bed.id,
      ward: bed.ward,
      status: to,
      patient: patient.name,
      doctor: patient.doctor,
      admitted: "Just now",
    };
    incoming = { ...state.incoming, [bed.ward]: rest };
  } else if (bed.status === "discharging") {
    // The patient leaves when the bed goes for cleaning.
    next = { id: bed.id, ward: bed.ward, status: to };
  } else {
    next = { ...bed, status: to };
  }

  return {
    ...state,
    incoming,
    beds: state.beds.map((b) => (b.id === bedId ? next : b)),
    last: { bedId, from: bed.status, to },
  };
}

export const guides: Record<
  GuideId,
  { title: string; summary: string; steps: { label: string; done: (s: BedDemoState) => boolean }[] }
> = {
  admit: {
    title: "Allocate an emergency bed",
    summary: "A patient is waiting in triage. Find a free bed and admit them.",
    steps: [
      { label: "Open the Emergency ward", done: (s) => s.ward === "emergency" },
      {
        label: "Select an available bed",
        done: (s) => {
          const bed = selectedBed(s);
          return bed?.ward === "emergency" && bed.status === "available";
        },
      },
      { label: "Admit the incoming patient", done: (s) => s.last?.to === "occupied" },
    ],
  },
  discharge: {
    title: "Clear a discharge bottleneck",
    summary: "Two beds are held by patients ready to leave. Free one up for the next admission.",
    steps: [
      {
        label: "Select a bed marked Discharging",
        done: (s) => selectedBed(s)?.status === "discharging",
      },
      { label: "Request sanitization", done: (s) => s.last?.to === "cleaning" },
      { label: "Mark the bed ready", done: (s) => s.last?.to === "available" },
    ],
  },
};

/** Which bed status the current guide step wants the visitor to pick, if any. */
export function guideTarget(state: BedDemoState): { ward: WardId; status: BedStatus } | null {
  if (!state.guide || state.guide.step !== (state.guide.id === "admit" ? 1 : 0)) return null;
  return state.guide.id === "admit"
    ? { ward: "emergency", status: "available" }
    : { ward: "general", status: "discharging" };
}

/** Adds a completed move to the log and remembers the state before it, for Undo. */
function record(prev: BedDemoState, next: BedDemoState): BedDemoState {
  const last = next.last;
  if (!last) return next;
  const before = prev.beds.find((b) => b.id === last.bedId);
  const after = next.beds.find((b) => b.id === last.bedId);
  const patient = after?.patient ?? before?.patient;
  const entry: LogEntry = {
    id: prev.moves + 1,
    bedId: last.bedId,
    ward: after?.ward ?? prev.ward,
    from: last.from,
    to: last.to,
    ...(patient ? { patient } : {}),
  };
  const snapshot: Snapshot = {
    beds: prev.beds,
    incoming: prev.incoming,
    last: prev.last,
    log: prev.log,
    selected: prev.selected,
  };
  return {
    ...next,
    moves: prev.moves + 1,
    undid: null,
    log: [entry, ...prev.log].slice(0, LOG_LIMIT),
    history: [snapshot, ...prev.history].slice(0, HISTORY_LIMIT),
  };
}

/** Puts back the state from before the last move. A running guide re-checks its steps. */
function undo(state: BedDemoState): BedDemoState {
  const [snapshot, ...history] = state.history;
  if (!snapshot) return state;
  const restored: BedDemoState = {
    ...state,
    ...snapshot,
    history,
    moves: state.moves + 1,
    undid: state.last ? { bedId: state.last.bedId, status: state.last.from } : null,
  };
  return restored.guide
    ? progressGuide({ ...restored, guide: { id: restored.guide.id, step: 0 } })
    : restored;
}

function progressGuide(state: BedDemoState): BedDemoState {
  if (!state.guide) return state;
  const steps = guides[state.guide.id].steps;
  let step = state.guide.step;
  while (step < steps.length && steps[step]?.done(state)) step += 1;
  return step === state.guide.step ? state : { ...state, guide: { id: state.guide.id, step } };
}

export function bedDemoReducer(state: BedDemoState, action: BedDemoAction): BedDemoState {
  switch (action.type) {
    case "ward":
      return progressGuide({ ...state, ward: action.ward, selected: null });
    case "shift":
      return { ...state, shift: action.shift };
    case "select":
      return progressGuide({ ...state, selected: action.bedId });
    case "advance": {
      const next = advanceBed(state, action.bedId);
      return next === state ? state : progressGuide(record(state, next));
    }
    case "undo":
      return undo(state);
    case "guide":
      // A guide starts from the sample data so its steps are always possible.
      return progressGuide({
        ...initialState(),
        shift: state.shift,
        ward: action.id === "discharge" ? "general" : state.ward,
        guide: { id: action.id, step: 0 },
      });
    case "endGuide":
      return { ...state, guide: null };
    case "reset":
      return { ...initialState(), shift: state.shift, ward: state.ward };
  }
}
