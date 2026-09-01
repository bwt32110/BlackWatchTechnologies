"use client";

import Link from "next/link";
import { Logo } from "@/components/Brand";
import { LangToggle } from "@/components/Switchers";
import { useApp } from "@/components/Providers";
import { signOut } from "@/app/actions/auth";

export function PortalNav({
  name,
  isAdmin,
  active,
}: {
  name: string;
  isAdmin: boolean;
  active: "dashboard" | "admin";
}) {
  const { t } = useApp();
  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-1.5 overflow-hidden rounded-full border border-line bg-surface/90 px-3 py-2 backdrop-blur-xl sm:gap-3 sm:px-4 sm:py-2.5"
        style={{ boxShadow: "var(--shadow-sm)" }}>
        <Logo small />

        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <Link
            href="/"
            className="hidden rounded-full px-3 py-1.5 text-sm font-semibold text-muted transition hover:text-fg md:inline-block"
          >
            {t("nav.backToSite")}
          </Link>
          {isAdmin && (
            <nav className="mr-1 hidden items-center gap-1 sm:flex">
              <Link
                href="/dashboard"
                className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                  active === "dashboard" ? "bg-primary-soft text-primary" : "text-muted hover:text-fg"
                }`}
              >
                {t("nav.myPortal")}
              </Link>
              <Link
                href="/admin"
                className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                  active === "admin" ? "bg-primary-soft text-primary" : "text-muted hover:text-fg"
                }`}
              >
                {t("nav.admin")}
              </Link>
            </nav>
          )}
          <LangToggle />
          <span className="hidden max-w-[150px] truncate text-[0.78rem] font-medium text-faint lg:inline">
            {name}
          </span>
          <form action={signOut}>
            <button className="btn btn-ghost shrink-0 whitespace-nowrap !px-3 !py-1.5 !text-[0.74rem] sm:!px-3.5 sm:!text-[0.78rem]" type="submit">
              {t("nav.signOut")}
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
