"use client";

import Link from "next/link";
import gsap from "gsap";
import { Logo, Reg, Sparkles } from "@/components/Brand";
import { LangToggle } from "@/components/Switchers";
import { Clouds } from "@/components/Clouds";
import { useApp } from "@/components/Providers";
import { SERVICES, loc } from "@/lib/data";
import { useGsap, revealOnScroll, EASE } from "@/lib/motion";

const ICONS: Record<string, JSX.Element> = {
  web: (
    <>
      <rect x="3" y="4" width="18" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3 9h18" stroke="currentColor" strokeWidth="1.7" />
    </>
  ),
  app: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M10.5 18.5h3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </>
  ),
  saas: (
    <>
      <path d="M12 3l8 4.2-8 4.2-8-4.2L12 3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M4 12.2l8 4.2 8-4.2M4 16.6l8 4.2 8-4.2" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </>
  ),
  seo: (
    <>
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </>
  ),
  data: (
    <path d="M4 20V11M9.3 20V4M14.7 20v-6.5M20 20V8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
  ),
  devops: (
    <>
      <circle cx="12" cy="12" r="3.1" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 2.6v2.6M12 18.8v2.6M2.6 12h2.6M18.8 12h2.6M5.4 5.4l1.9 1.9M16.7 16.7l1.9 1.9M18.6 5.4l-1.9 1.9M7.3 16.7l-1.9 1.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </>
  ),
};

export function Landing({ signedIn }: { signedIn: boolean }) {
  const { t, lang } = useApp();

  const steps = [
    { n: "01", h: t("landing.step1"), d: t("landing.step1d") },
    { n: "02", h: t("landing.step2"), d: t("landing.step2d") },
    { n: "03", h: t("landing.step3"), d: t("landing.step3d") },
    { n: "04", h: t("landing.step4"), d: t("landing.step4d") },
  ];

  const scope = useGsap<HTMLDivElement>(({ q }) => {
    // ── page-load timeline ────────────────────────────────────────
    const tl = gsap.timeline({ defaults: { ease: EASE, duration: 0.7 } });

    tl.fromTo(q("[data-anim='nav']"), { autoAlpha: 0, y: -18 }, { autoAlpha: 1, y: 0, duration: 0.6 })
      .fromTo(q("[data-anim='hero-chip']"), { autoAlpha: 0, y: 14, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5 }, "-=0.25")
      .fromTo(q("[data-anim='hero-line']"), { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, stagger: 0.09 }, "-=0.2")
      .fromTo(q("[data-anim='hero-sub']"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0 }, "-=0.45")
      .fromTo(q("[data-anim='hero-cta']"), { autoAlpha: 0, y: 18, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, stagger: 0.08, duration: 0.5 }, "-=0.4")
      .fromTo(q("[data-anim='hero-trust']"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.55 }, "-=0.3");

    // ── sparkles: gentle float + drift on scroll ──────────────────
    q(".sparkle").forEach((el, i) => {
      gsap.set(el, { opacity: 0.28 });
      gsap.to(el, {
        y: i % 2 ? 14 : -16,
        rotate: i % 2 ? 24 : -20,
        opacity: 0.62,
        scale: 1.08,
        duration: 3.4 + i * 0.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    });

    // ── cloud bands drift slightly as you scroll ──────────────────
    q("[data-parallax='cloud']").forEach((el) => {
      gsap.fromTo(
        el,
        { xPercent: -2 },
        {
          xPercent: 2,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
        },
      );
    });

    // ── section headings + card grids reveal on scroll ────────────
    q("[data-anim='head']").forEach((el) => revealOnScroll([el], { y: 24 }));
    revealOnScroll(q("[data-anim='svc']"), { stagger: 0.08, y: 34 });
    revealOnScroll(q("[data-anim='step']"), { stagger: 0.1, y: 30 });
    revealOnScroll(q("[data-anim='foot']"), { y: 18, start: "top bottom" });

    // ── card lift on hover (GSAP, so it composes with the reveal) ─
    q("[data-anim='svc']").forEach((el) => {
      const enter = () => gsap.to(el, { y: -8, duration: 0.32, ease: "power2.out", overwrite: "auto" });
      const leave = () => gsap.to(el, { y: 0, duration: 0.42, ease: "power2.out", overwrite: "auto" });
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });
  }, [lang, signedIn]);

  return (
    <div ref={scope}>
      {/* ── nav ── */}
      <header className="px-4 pt-4">
        <div
          data-anim="nav"
          className="mx-auto flex max-w-[1120px] items-center justify-between gap-1.5 overflow-hidden rounded-full border border-line bg-surface/90 px-3 py-2 backdrop-blur-xl sm:gap-3 sm:px-4 sm:py-2.5"
          style={{ boxShadow: "var(--shadow-sm)" }}
        >
          <Logo small />
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <LangToggle />
            {signedIn ? (
              <Link href="/dashboard" className="btn btn-ink shrink-0 whitespace-nowrap !px-3.5 !py-2 !text-[0.75rem] sm:!px-4 sm:!text-[0.82rem]">
                {t("nav.goToPortal")}
              </Link>
            ) : (
              <>
                <Link href="/login" className="btn btn-ghost hidden !py-2 !text-[0.82rem] sm:inline-flex">
                  {t("nav.signIn")}
                </Link>
                <Link href="/signup" className="btn btn-ink shrink-0 whitespace-nowrap !px-3.5 !py-2 !text-[0.75rem] sm:!px-4 sm:!text-[0.82rem]">
                  {t("nav.getStarted")}
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ── hero ── */}
      <section className="relative overflow-hidden pb-24 pt-16 text-center sm:pt-24">
        <Sparkles />
        <div className="mx-auto max-w-[900px] px-5">
          <span data-anim="hero-chip" className="chip">{t("landing.eyebrow")}</span>
          <h1 className="h-display mx-auto mt-6 max-w-[16ch] text-[2.5rem] leading-[1.06] sm:text-[3.6rem]">
            <span data-anim="hero-line" className="block">{t("landing.h1a")}</span>
            <span data-anim="hero-line" className="block text-primary">{t("landing.h1b")}</span>
            <span data-anim="hero-line" className="block">{t("landing.h1c")}</span>
          </h1>
          <p data-anim="hero-sub" className="mx-auto mt-5 max-w-[58ch] text-[1.02rem] text-muted">
            {t("landing.sub")}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link data-anim="hero-cta" href={signedIn ? "/dashboard" : "/signup"} className="btn btn-primary !px-7 !py-3.5 !text-base">
              {signedIn ? t("nav.openPortal") : t("landing.ctaCreate")}
            </Link>
            <a data-anim="hero-cta" href="https://www.blackwatchtechnologies.in" className="btn btn-ink !px-7 !py-3.5 !text-base">
              {t("landing.visitSite")}
            </a>
          </div>
          <div data-anim="hero-trust" className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <Reg />
            <span className="text-sm text-muted">{t("landing.regNote")}</span>
          </div>
        </div>
        <Clouds fill="var(--bg-2)" />
      </section>

      {/* ── services ── */}
      <section className="relative overflow-hidden bg-bg2 py-20">
        <div className="mx-auto max-w-[1120px] px-5">
          <div data-anim="head" className="mb-10 text-center">
            <h2 className="h-display text-[1.9rem] sm:text-[2.4rem]">{t("landing.servicesTitle")}</h2>
            <p className="mt-3 text-muted">{t("landing.servicesSub")}</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.filter((s) => s.key !== "advice").map((s) => (
              <div key={s.key} data-anim="svc" className="card p-6" style={{ boxShadow: "var(--shadow-sm)" }}>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-soft text-primary">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                    {ICONS[s.key]}
                  </svg>
                </span>
                <h3 className="h-display mt-4 text-[1.12rem]">{loc(s.name, lang)}</h3>
                <p className="mt-2 min-h-[2.6em] text-sm text-muted">{loc(s.blurb, lang)}</p>
                <p className="mt-4 font-bold text-primary">{loc(s.price, lang)}</p>
              </div>
            ))}
          </div>
        </div>
        <Clouds fill="var(--bg)" />
      </section>

      {/* ── how it works ── */}
      <section className="py-20">
        <div className="mx-auto max-w-[1120px] px-5">
          <h2 data-anim="head" className="h-display mb-10 text-center text-[1.9rem] sm:text-[2.4rem]">
            {t("landing.howTitle")}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} data-anim="step" className="card p-5">
                <span className="text-[0.78rem] font-extrabold text-primary">{s.n}</span>
                <h3 className="h-display mt-3 text-[1.05rem]">{s.h}</h3>
                <p className="mt-2 text-sm text-muted">{s.d}</p>
              </div>
            ))}
          </div>
          <div data-anim="head" className="mt-10 text-center">
            <Link href={signedIn ? "/dashboard" : "/signup"} className="btn btn-primary !px-7 !py-3.5 !text-base">
              {signedIn ? t("nav.openPortal") : t("landing.startNow")}
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-line py-9">
        <div data-anim="foot" className="mx-auto flex max-w-[1120px] flex-col gap-2 px-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-sm text-faint">{t("footer.line1", { year: new Date().getFullYear() })}</p>
          <p className="text-[0.78rem] text-faint">{t("footer.line2")}</p>
        </div>
      </footer>
    </div>
  );
}
