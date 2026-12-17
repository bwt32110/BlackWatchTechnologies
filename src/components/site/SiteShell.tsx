"use client";

import gsap from "gsap";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useApp } from "@/components/Providers";
import { useGsap, revealOnScroll, countUp, EASE } from "@/lib/motion";

/** Wraps every marketing page: sticky nav, GSAP choreography, footer. */
export function SiteShell({ signedIn, children }: { signedIn: boolean; children: React.ReactNode }) {
  const { lang } = useApp();

  const scope = useGsap<HTMLDivElement>(({ q }) => {
    gsap
      .timeline({ defaults: { ease: EASE, duration: 0.7 } })
      .fromTo(q("[data-anim='hero']"), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, stagger: 0.09 });

    q("[data-anim='head']").forEach((el) => revealOnScroll([el], { y: 24 }));

    // group cards by their grid so each row staggers together
    const groups = new Map<Element, HTMLElement[]>();
    q("[data-anim='card']").forEach((el) => {
      const parent = el.parentElement as Element;
      groups.set(parent, [...(groups.get(parent) ?? []), el]);
    });
    groups.forEach((els) => revealOnScroll(els, { stagger: 0.08, y: 30 }));

    q("[data-count]").forEach((el) => countUp(el, Number(el.textContent || 0)));

    q("[data-sparkle]").forEach((el, i) => {
      gsap.set(el, { opacity: 0.26 });
      gsap.to(el, {
        y: i % 2 ? 13 : -15, rotate: i % 2 ? 22 : -18, opacity: 0.58, scale: 1.1,
        duration: 3.3 + i * 0.5, ease: "sine.inOut", repeat: -1, yoyo: true,
      });
    });

    q("[data-parallax]").forEach((el) =>
      gsap.fromTo(el, { xPercent: -2 }, {
        xPercent: 2, ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
      }));
  }, [lang, children]);

  return (
    <div ref={scope}>
      <SiteNav signedIn={signedIn} />
      <main>{children}</main>
      <SiteFooter signedIn={signedIn} />
    </div>
  );
}
