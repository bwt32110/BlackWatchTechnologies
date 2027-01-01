"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const EASE = "power3.out";

export function reducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Runs a GSAP setup function inside a scoped context so every tween and
 * ScrollTrigger it creates is reverted automatically on unmount.
 *
 * If motion is reduced (or anything throws) all `[data-anim]` elements are
 * simply made visible, so content is never left stuck at opacity 0.
 */
export function useGsap<T extends HTMLElement>(
  setup: (ctx: { root: T; q: (sel: string) => HTMLElement[] }) => void,
  deps: unknown[] = [],
): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reveal = () => {
      root.querySelectorAll<HTMLElement>("[data-anim]").forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
    };

    if (reducedMotion()) {
      reveal();
      return;
    }

    let ctx: gsap.Context | undefined;
    try {
      ctx = gsap.context((self) => {
        const q = (sel: string) => (self.selector?.(sel) as HTMLElement[]) ?? [];
        setup({ root, q });
      }, root);
    } catch {
      reveal();
    }

    // Recalculate positions once webfonts have settled, then make sure no
    // element is left permanently invisible. An element sitting in the last
    // sliver of the page can never cross a "top 88%" trigger line, because the
    // page stops scrolling before that line reaches it — so reveal those.
    const t = window.setTimeout(() => {
      ScrollTrigger.refresh();
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const deepestTriggerLine = maxScroll + window.innerHeight * 0.88;
      root.querySelectorAll<HTMLElement>("[data-anim]").forEach((el) => {
        if (parseFloat(getComputedStyle(el).opacity) > 0.01) return;
        const docTop = el.getBoundingClientRect().top + window.scrollY;
        if (docTop > deepestTriggerLine) {
          gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.5, ease: EASE });
        }
      });
    }, 400);

    return () => {
      window.clearTimeout(t);
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}

/** Fade + rise a set of elements as they scroll into view. */
export function revealOnScroll(
  els: HTMLElement[],
  opts: { stagger?: number; y?: number; start?: string } = {},
) {
  if (!els.length) return;
  gsap.fromTo(
    els,
    { autoAlpha: 0, y: opts.y ?? 28 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.75,
      ease: EASE,
      stagger: opts.stagger ?? 0.09,
      scrollTrigger: { trigger: els[0], start: opts.start ?? "top 88%", once: true },
    },
  );
}

/** Counts a number up from 0 when it scrolls into view. */
export function countUp(el: HTMLElement, to: number) {
  const obj = { v: 0 };
  gsap.to(obj, {
    v: to,
    duration: Math.min(1.4, 0.5 + to * 0.03),
    ease: "power2.out",
    scrollTrigger: { trigger: el, start: "top 92%", once: true },
    onUpdate: () => {
      el.textContent = String(Math.round(obj.v));
    },
  });
}
