import { useEffect, useState, type RefObject } from "react";

import { countText, GSAP_EASE, loadGsap, prefersReducedMotion, watchLayout } from "@/lib/motion";

/**
 * idle: server render (visible without JS). armed: waiting to scroll into view (contents hidden
 * by CSS). playing: the entrance timeline owns the styles. done: back to plain markup.
 */
export type PreviewPhase = "idle" | "armed" | "playing" | "done";

type Gsap = Awaited<ReturnType<typeof loadGsap>>["gsap"];

/** Entrance timeline for one preview, driven by the data-anim* markers in the dashboard kit. */
function buildTimeline(gsap: Gsap, root: HTMLElement, onComplete: () => void) {
  const q = gsap.utils.selector(root);
  const animated = q("[data-anim], [data-anim-bar], [data-anim-fill]");
  const tl = gsap.timeline({
    defaults: { ease: GSAP_EASE.out, duration: 0.5 },
    onComplete: () => {
      gsap.set(animated, { clearProps: "opacity,transform" });
      onComplete();
    },
  });

  const enter = (name: string, from: gsap.TweenVars, to: gsap.TweenVars, at: number) => {
    const els = q(`[data-anim="${name}"]`);
    if (els.length)
      tl.fromTo(els, { opacity: 0, ...from }, { opacity: 1, x: 0, y: 0, scale: 1, ...to }, at);
    return els.length;
  };

  // Frame and navigation, then cards, then the rows inside them.
  enter("side", { x: -12 }, {}, 0);
  enter("top", { y: -8 }, {}, 0.05);
  enter("nav", { x: -6 }, { duration: 0.3, stagger: 0.03 }, 0.15);
  enter("head", { y: 8 }, {}, 0.15);
  enter("card", { y: 12 }, { stagger: 0.06 }, 0.25);
  const rows = q('[data-anim="row"]').length;
  enter("row", { y: 6 }, { duration: 0.35, stagger: { amount: Math.min(0.6, rows * 0.03) } }, 0.45);
  enter("pop", { scale: 0.94 }, { duration: 0.35, stagger: 0.04 }, 0.5);

  // Charts: lines draw left to right, bars and progress fills grow, donuts sweep.
  for (const rect of q("[data-anim-clip]")) {
    const width = Number(rect.getAttribute("data-w"));
    tl.fromTo(
      rect,
      { attr: { width: 0 } },
      { attr: { width }, duration: 0.9, ease: GSAP_EASE.inOut },
      0.5,
    );
  }
  const bars = q("[data-anim-bar]");
  if (bars.length) {
    tl.fromTo(
      bars,
      { scaleY: 0, transformOrigin: "50% 100%" },
      { scaleY: 1, duration: 0.5, stagger: 0.05 },
      0.55,
    );
  }
  const fills = q("[data-anim-fill]");
  if (fills.length) {
    tl.fromTo(
      fills,
      { scaleX: 0, transformOrigin: "0% 50%" },
      { scaleX: 1, duration: 0.6, stagger: 0.04 },
      0.6,
    );
  }
  for (const arc of q("[data-anim-donut]")) {
    const final = arc.getAttribute("stroke-dasharray") ?? "";
    const circumference = final.split(" ")[1] ?? "0";
    tl.fromTo(
      arc,
      { attr: { "stroke-dasharray": `0 ${circumference}` } },
      { attr: { "stroke-dasharray": final }, duration: 0.9, ease: GSAP_EASE.inOut },
      0.55,
    );
  }

  // Counters write into the existing text node, and end on the exact original string.
  for (const el of q("[data-count]")) {
    const node = el.firstChild;
    const template = node?.nodeValue;
    if (!node || node.nodeType !== Node.TEXT_NODE || !template) continue;
    const state = { p: 0 };
    node.nodeValue = countText(template, 0);
    tl.to(
      state,
      {
        p: 1,
        duration: 0.9,
        ease: "power2.out",
        onUpdate: () => {
          node.nodeValue = countText(template, state.p);
        },
      },
      0.4,
    );
  }

  return tl;
}

/** Plays a preview's entrance once, when it first scrolls into view. */
export function usePreviewMotion(ref: RefObject<HTMLElement | null>): PreviewPhase {
  const [phase, setPhase] = useState<PreviewPhase>("idle");

  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;

    let cancelled = false;
    let ctx: gsap.Context | undefined;
    let timeline: gsap.core.Timeline | undefined;
    let releaseLayout: (() => void) | undefined;
    setPhase("armed");

    loadGsap()
      .then(({ gsap, ScrollTrigger }) => {
        if (cancelled) return;
        releaseLayout = watchLayout(ScrollTrigger);
        ctx = gsap.context(() => {
          ScrollTrigger.create({
            trigger: root,
            start: "top 88%",
            once: true,
            onEnter: () => {
              setPhase("playing");
              timeline = buildTimeline(gsap, root, () => {
                // Finished previews no longer need their positions tracked.
                releaseLayout?.();
                setPhase("done");
              });
            },
          });
        }, root);
      })
      .catch(() => {
        if (!cancelled) setPhase("done");
      });

    return () => {
      cancelled = true;
      releaseLayout?.();
      timeline?.kill();
      ctx?.revert();
    };
  }, [ref]);

  return phase;
}
