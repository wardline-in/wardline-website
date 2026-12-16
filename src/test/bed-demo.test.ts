import { describe, expect, it } from "vitest";

import { bedDemoReducer, initialState, wardSummary, type BedDemoState } from "@/lib/bed-demo";

const bed = (s: BedDemoState, id: string) => s.beds.find((b) => b.id === id);
const advance = (s: BedDemoState, bedId: string) => bedDemoReducer(s, { type: "advance", bedId });

describe("bed demo", () => {
  it("moves a bed from occupied to discharging, cleaning, available, then admits the next patient", () => {
    let s = initialState();
    expect(bed(s, "G-01")?.status).toBe("occupied");
    s = advance(s, "G-01");
    expect(bed(s, "G-01")).toMatchObject({ status: "discharging", patient: "Ananya Rao" });
    s = advance(s, "G-01");
    expect(bed(s, "G-01")?.status).toBe("cleaning");
    expect(bed(s, "G-01")?.patient).toBeUndefined();
    s = advance(s, "G-01");
    expect(bed(s, "G-01")?.status).toBe("available");
    const first = s.incoming.general[0]?.name;
    s = advance(s, "G-01");
    expect(bed(s, "G-01")).toMatchObject({ status: "occupied", patient: first });
    expect(s.incoming.general.map((p) => p.name)).not.toContain(first);
  });

  it("does not admit when no patient is waiting for the ward", () => {
    const s: BedDemoState = {
      ...initialState(),
      incoming: { emergency: [], icu: [], general: [] },
    };
    expect(advance(s, "G-05")).toBe(s);
  });

  it("counts discharging beds as occupied until the patient leaves", () => {
    let s = initialState();
    // General Inpatient sample: 7 occupied + 2 discharging of 12 beds.
    expect(wardSummary(s.beds, "general")).toMatchObject({
      occupancy: 75,
      discharging: 2,
      cleaning: 1,
      available: 2,
    });
    s = advance(s, "G-02");
    expect(wardSummary(s.beds, "general")).toMatchObject({
      occupancy: 67,
      discharging: 1,
      cleaning: 2,
    });
  });

  it("walks the emergency allocation guide in three steps", () => {
    let s = bedDemoReducer(initialState(), { type: "guide", id: "admit" });
    expect(s.guide?.step).toBe(0);
    s = bedDemoReducer(s, { type: "ward", ward: "emergency" });
    expect(s.guide?.step).toBe(1);
    s = bedDemoReducer(s, { type: "select", bedId: "E-01" });
    expect(s.guide?.step).toBe(1);
    s = bedDemoReducer(s, { type: "select", bedId: "E-03" });
    expect(s.guide?.step).toBe(2);
    s = advance(s, "E-03");
    expect(s.guide?.step).toBe(3);
  });
});
