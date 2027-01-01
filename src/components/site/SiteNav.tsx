"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Brand";
import { LangToggle } from "@/components/Switchers";
import { useApp } from "@/components/Providers";
import { SITE_NAV, M, L, CONTACT } from "@/lib/site";

export function SiteNav({ signedIn }: { signedIn: boolean }) {
  const { lang } = useApp();
  const path = usePathname();
  const [open, setOpen] = useState(false);

  const portalHref = signedIn ? "/dashboard" : "/login";
  const portalLabel = L(signedIn ? M.myPortal : M.clientLogin, lang);

  return (
    /* sticky (not fixed) so the bar occupies real layout space and can never
       overlap the page content beneath it */
    <header className="sticky top-0 z-50 px-4 pt-4">
      <div
        className="mx-auto flex max-w-[1140px] items-center justify-between gap-1.5 overflow-hidden rounded-full border border-line bg-surface/90 px-3 py-2 backdrop-blur-xl sm:gap-3 sm:px-4 sm:py-2.5"
        style={{ boxShadow: "var(--shadow-sm)" }}
      >
        <Logo small />

        <nav className="hidden items-center gap-0.5 lg:flex">
          {SITE_NAV.map((n) => {
            const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`rounded-full px-3 py-1.5 text-[0.85rem] font-semibold transition ${
                  active ? "bg-primary-soft text-primary" : "text-muted hover:text-fg"
                }`}
              >
                {L(n.k, lang)}
              </Link>
            );
          })}
        </nav>

        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <LangToggle />
          <Link
            href={portalHref}
            className="btn btn-ink shrink-0 whitespace-nowrap max-[389px]:hidden !px-3.5 !py-2 !text-[0.75rem] sm:!px-4 sm:!text-[0.82rem]"
          >
            {portalLabel}
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
            className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line2 bg-surface lg:hidden"
          >
            <span className="relative block h-[13px] w-[17px]">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="absolute left-0 block h-[2px] w-full rounded bg-fg transition-all duration-300"
                  style={
                    open
                      ? { top: 5.5, transform: i === 1 ? "scaleX(0)" : `rotate(${i === 0 ? 45 : -45}deg)` }
                      : { top: i * 5.5 }
                  }
                />
              ))}
            </span>
          </button>
        </div>
      </div>

      {/* mobile sheet */}
      <div
        className={`mx-auto mt-2 max-w-[1140px] overflow-hidden rounded-[22px] border border-line bg-surface transition-all duration-300 lg:hidden ${
          open ? "max-h-[560px] opacity-100" : "pointer-events-none max-h-0 border-transparent opacity-0"
        }`}
        style={{ boxShadow: open ? "var(--shadow)" : "none" }}
      >
        <nav className="flex flex-col p-2">
          {SITE_NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-[1.05rem] font-bold text-fg transition hover:bg-primary-soft hover:text-primary"
            >
              {L(n.k, lang)}
            </Link>
          ))}
          <Link
            href={portalHref}
            onClick={() => setOpen(false)}
            className="mt-1 rounded-2xl bg-primary-soft px-4 py-3 text-[1.05rem] font-bold text-primary"
          >
            {portalLabel}
          </Link>
          <div className="px-4 pb-3 pt-4 text-[0.8rem] leading-7 text-muted">
            <div><b className="text-fg">{CONTACT.phone}</b> · {CONTACT.alt}</div>
            <div>{CONTACT.email}</div>
            <div>Udyam · {CONTACT.udyam}</div>
          </div>
        </nav>
      </div>
    </header>
  );
}
