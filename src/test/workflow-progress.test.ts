import { describe, expect, it } from "vitest";

import { stepsReached } from "@/lib/motion";

describe("stepsReached", () => {
  it("lights no step before the workflow is scrolled into", () => {
    expect(stepsReached(0, 6)).toBe(0);
    expect(stepsReached(-0.2, 6)).toBe(0);
  });

  it("lights steps one after another as progress grows", () => {
    expect(stepsReached(0.01, 6)).toBe(1);
    expect(stepsReached(0.5, 6)).toBe(3);
    expect(stepsReached(0.51, 6)).toBe(4);
  });

  it("lights every step at the end and never more", () => {
    expect(stepsReached(1, 6)).toBe(6);
    expect(stepsReached(1.4, 6)).toBe(6);
  });
});
