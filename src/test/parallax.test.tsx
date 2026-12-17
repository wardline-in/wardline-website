import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Parallax } from "@/components/site/Parallax";

type Bundle = Awaited<ReturnType<typeof import("@/lib/motion").loadGsap>>;

const h = vi.hoisted(() => ({
  live: 0, // scroll triggers alive right now
  created: 0,
  cleared: 0, // times the transform was handed back
  watching: 0, // layout watchers held
  resolve: undefined as (() => void) | undefined,
}));

vi.mock("@/lib/motion", async (original) => {
  const actual = await original<typeof import("@/lib/motion")>();
  const gsap = {
    fromTo: () => {
      h.live += 1;
      h.created += 1;
      return { kill: () => {}, scrollTrigger: { kill: () => (h.live -= 1) } };
    },
    set: () => (h.cleared += 1),
  };
  return {
    ...actual,
    loadGsap: () =>
      new Promise<Bundle>((resolve) => {
        h.resolve = () => resolve({ gsap, ScrollTrigger: {} } as unknown as Bundle);
      }),
    watchLayout: () => {
      h.watching += 1;
      return () => (h.watching -= 1);
    },
  };
});

let matches = false;
const listeners = new Set<() => void>();
const realMatchMedia = window.matchMedia;

async function setMatches(next: boolean) {
  matches = next;
  await act(async () => {
    for (const listener of listeners) listener();
  });
}
async function finishImport() {
  await act(async () => {
    h.resolve?.();
  });
}

beforeEach(() => {
  Object.assign(h, { live: 0, created: 0, cleared: 0, watching: 0, resolve: undefined });
  matches = false;
  listeners.clear();
  window.matchMedia = ((media: string) => ({
    media,
    get matches() {
      return matches;
    },
    addEventListener: (_: string, fn: () => void) => listeners.add(fn),
    removeEventListener: (_: string, fn: () => void) => listeners.delete(fn),
  })) as unknown as typeof window.matchMedia;
});
afterEach(() => {
  window.matchMedia = realMatchMedia;
});

describe("Parallax", () => {
  it("stays still on a narrow screen or with reduced motion", () => {
    render(<Parallax>x</Parallax>);
    expect(h.resolve).toBeUndefined();
    expect(h.created).toBe(0);
  });

  it("starts and stops as the screen or motion setting changes, never doubling up", async () => {
    render(<Parallax>x</Parallax>);

    await setMatches(true);
    await setMatches(true); // a repeated notice must not start a second one
    await finishImport();
    expect(h.live).toBe(1);
    expect(h.watching).toBe(1);

    await setMatches(false);
    expect(h.live).toBe(0);
    expect(h.watching).toBe(0);
    expect(h.cleared).toBe(1);

    await setMatches(true);
    await finishImport();
    expect(h.live).toBe(1);
    expect(h.created).toBe(2);
  });

  it("creates nothing when the import finishes after it was switched off or unmounted", async () => {
    matches = true;
    const first = render(<Parallax>x</Parallax>);
    await setMatches(false);
    await finishImport();
    expect(h.created).toBe(0);

    matches = true;
    await setMatches(true);
    first.unmount();
    await finishImport();
    expect(h.created).toBe(0);
    expect(listeners.size).toBe(0);
  });
});
