"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/Brand";
import { ThemeToggle, LangToggle } from "@/components/Switchers";
import { useApp } from "@/components/Providers";

export function SiteNav({
  signedIn,
  active = "home",
}: {
  signedIn: boolean;
  active?: "home" | "student";
}) {
  const { lang } = useApp();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: lang === "bn" ? "হোম" : "Home", key: "home" },
    { href: "/#services", label: lang === "bn" ? "সার্ভিসেস" : "Services", key: "services" },
    { href: "/#work", label: lang === "bn" ? "কাজ" : "Work", key: "work" },
    { href: "/#hiring", label: lang === "bn" ? "হায়ারিং" : "Hiring", key: "hiring" },
    { href: "/#about", label: lang === "bn" ? "আমাদের সম্পর্কে" : "About", key: "about" },
    { href: "/#contact", label: lang === "bn" ? "যোগাযোগ" : "Contact", key: "contact" },
    { href: "/student", label: lang === "bn" ? "স্টুডেন্ট" : "Student", key: "student" },
  ];

  return (
    <header className="sticky top-0 z-50 px-4 pt-3">
      <div
        className="mx-auto flex max-w-[1160px] items-center justify-between gap-2 rounded-full border border-line bg-surface/90 px-3 py-2 backdrop-blur-xl sm:px-4"
        style={{ boxShadow: "var(--shadow-sm)" }}
      >
        <Logo small />

        {/* Desktop nav links matching screenshot pill */}
        <nav className="hidden items-center gap-0.5 lg:flex">
          {links.map((item) => {
            const isActive =
              (active === "student" && item.key === "student") ||
              (active === "home" && item.key === "contact");
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`rounded-full px-3 py-1.5 text-[0.82rem] font-semibold transition ${
                  isActive
                    ? "bg-primary-soft text-primary"
                    : "text-muted hover:bg-surface2 hover:text-fg"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <LangToggle />
          {/* On a phone this moves into the menu, so the menu button always fits. */}
          <span className="hidden sm:block"><ThemeToggle /></span>

          <Link
            href="/student/login"
            className="btn btn-ghost hidden whitespace-nowrap !px-3 !py-1.5 !text-[0.78rem] sm:inline-flex"
          >
            {lang === "bn" ? "স্টুডেন্ট লগইন" : "Student login"}
          </Link>

          {signedIn ? (
            <Link
              href="/dashboard"
              className="btn btn-ink shrink-0 whitespace-nowrap max-[389px]:hidden !px-3.5 !py-2 !text-[0.75rem] sm:!px-4 sm:!text-[0.82rem]"
            >
              {lang === "bn" ? "পোর্টাল" : "Client portal"}
            </Link>
          ) : (
            <Link
              href="/login"
              className="btn btn-ink shrink-0 whitespace-nowrap max-[389px]:hidden !px-3.5 !py-2 !text-[0.75rem] sm:!px-4 sm:!text-[0.82rem]"
            >
              {lang === "bn" ? "ক্লায়েন্ট লগইন" : "Client login"}
            </Link>
          )}

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={lang === "bn" ? "মেনু" : "Menu"}
            aria-expanded={open}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-surface2 text-fg lg:hidden"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d={open ? "M6 6l12 12M6 18L18 6" : "M4 7h16M4 12h16M4 17h16"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div
          className="mx-auto mt-2 max-w-[1160px] rounded-2xl border border-line bg-surface/95 p-3 backdrop-blur-xl lg:hidden"
          style={{ boxShadow: "var(--shadow)" }}
        >
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {links.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-3 py-2 text-center text-sm font-semibold transition ${
                  active === "student" && item.key === "student"
                    ? "bg-primary-soft text-primary"
                    : "text-fg hover:bg-surface2"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/student/login"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-primary-soft px-3 py-2 text-center text-sm font-semibold text-primary sm:hidden"
            >
              {lang === "bn" ? "স্টুডেন্ট লগইন" : "Student login"}
            </Link>
            {/* The smallest phones have no room for this button in the bar. */}
            <Link
              href={signedIn ? "/dashboard" : "/login"}
              onClick={() => setOpen(false)}
              className="rounded-xl bg-ink px-3 py-2 text-center text-sm font-semibold text-ink-fg min-[390px]:hidden"
            >
              {signedIn ? (lang === "bn" ? "পোর্টাল" : "Client portal") : lang === "bn" ? "ক্লায়েন্ট লগইন" : "Client login"}
            </Link>
            <div className="grid place-items-center sm:hidden"><ThemeToggle /></div>
          </div>
        </div>
      )}
    </header>
  );
}
