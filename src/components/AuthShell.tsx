"use client";

import Link from "next/link";
import { Logo, Sparkles } from "@/components/Brand";
import { LangToggle } from "@/components/Switchers";
import { useApp } from "@/components/Providers";
import { useGsap, EASE } from "@/lib/motion";
import gsap from "gsap";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const { t, lang } = useApp();

  const scope = useGsap<HTMLElement>(({ q }) => {
    gsap
      .timeline({ defaults: { ease: EASE, duration: 0.6 } })
      .fromTo(q("[data-anim='auth-top']"), { autoAlpha: 0, y: -14 }, { autoAlpha: 1, y: 0, duration: 0.5 })
      .fromTo(q("[data-anim='auth-card']"), { autoAlpha: 0, y: 28, scale: 0.985 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7 }, "-=0.25")
      .fromTo(q("[data-anim='auth-foot']"), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.5 }, "-=0.4");

    q(".sparkle").forEach((el, i) => {
      gsap.set(el, { opacity: 0.26 });
      gsap.to(el, {
        y: i % 2 ? 12 : -14,
        rotate: i % 2 ? 20 : -18,
        opacity: 0.6,
        duration: 3.2 + i * 0.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    });
  }, [lang, title]);

  return (
    <main ref={scope} className="relative mx-auto flex min-h-screen w-full max-w-[460px] flex-col justify-center px-5 py-14">
      <Sparkles />
      <div data-anim="auth-top" className="mb-7 flex items-center justify-between gap-3">
        <Logo />
        <div className="flex items-center gap-2">
          <LangToggle />
        </div>
      </div>

      <div data-anim="auth-card" className="card p-7 sm:p-8">
        <span className="chip">{t("auth.portal")}</span>
        <h1 className="h-display mb-2 mt-4 text-[1.85rem] leading-[1.12]">{title}</h1>
        <p className="mb-7 text-[0.95rem] text-muted">{subtitle}</p>
        {children}
      </div>

      <p data-anim="auth-foot" className="mt-6 text-center text-sm text-muted">{footer}</p>
      <p data-anim="auth-foot" className="mt-7 text-center text-[0.75rem] font-medium text-faint">
        <Link href="/" className="transition hover:text-primary">
          {t("auth.back")}
        </Link>
      </p>
    </main>
  );
}

export function FormError({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="rounded-xl border px-3 py-2 text-sm"
      style={{ borderColor: "var(--crit)", background: "var(--crit-soft)", color: "var(--crit)" }}
    >
      {children}
    </p>
  );
}

export function FormOk({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="rounded-xl border px-3 py-2 text-sm"
      style={{ borderColor: "var(--ok)", background: "var(--ok-soft)", color: "var(--ok)" }}
    >
      {children}
    </p>
  );
}
