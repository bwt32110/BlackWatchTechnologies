"use client";

import Link from "next/link";
import { Logo, Sparkles } from "@/components/Brand";
import { ThemeToggle, LangToggle } from "@/components/Switchers";
import { useApp } from "@/components/Providers";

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
  const { t } = useApp();
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-[460px] flex-col justify-center px-5 py-14">
      <Sparkles />
      <div className="mb-7 flex items-center justify-between gap-3">
        <Logo />
        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
        </div>
      </div>

      <div className="card animate-rise p-7 sm:p-8">
        <span className="chip">{t("auth.portal")}</span>
        <h1 className="h-display mb-2 mt-4 text-[1.85rem] leading-[1.12]">{title}</h1>
        <p className="mb-7 text-[0.95rem] text-muted">{subtitle}</p>
        {children}
      </div>

      <p className="mt-6 text-center text-sm text-muted">{footer}</p>
      <p className="mt-7 text-center text-[0.75rem] font-medium text-faint">
        <Link href="/" className="transition hover:text-primary">
          {t("auth.back")}
        </Link>
        {" · "}<Link href="/privacy" className="transition hover:text-primary">Privacy</Link>
        {" · "}<Link href="/terms" className="transition hover:text-primary">Terms</Link>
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
