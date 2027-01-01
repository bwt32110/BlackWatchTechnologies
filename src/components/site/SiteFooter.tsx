"use client";

import Link from "next/link";
import { useApp } from "@/components/Providers";
import { SITE_NAV, M, L, CONTACT } from "@/lib/site";
import { SERVICES, loc } from "@/lib/data";

export function SiteFooter({ signedIn }: { signedIn: boolean }) {
  const { lang } = useApp();
  return (
    <footer className="mt-6 border-t border-line bg-surface2">
      <div className="mx-auto max-w-[1140px] px-5">
        <div className="grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.2fr]">
          <div>
            <b className="text-[1.1rem] font-extrabold">BlackWatch Technologies</b>
            <p className="mt-2.5 max-w-[34ch] text-[0.87rem] text-muted">{L(M.footDesc, lang)}</p>
            <div className="chip mt-4">Udyam · {CONTACT.udyam}</div>
          </div>

          <div>
            <h4 className="mb-3 text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-faint">{L(M.fNavigate, lang)}</h4>
            {SITE_NAV.map((n) => (
              <Link key={n.href} href={n.href} className="block py-1 text-[0.89rem] text-muted transition hover:text-primary">
                {L(n.k, lang)}
              </Link>
            ))}
            <Link href={signedIn ? "/dashboard" : "/login"} className="block py-1 text-[0.89rem] text-muted transition hover:text-primary">
              {L(M.fPortal, lang)}
            </Link>
          </div>

          <div>
            <h4 className="mb-3 text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-faint">{L(M.fServices, lang)}</h4>
            {SERVICES.filter((s) => s.key !== "advice").map((s) => (
              <Link key={s.key} href="/services" className="block py-1 text-[0.89rem] text-muted transition hover:text-primary">
                {loc(s.name, lang)}
              </Link>
            ))}
          </div>

          <div>
            <h4 className="mb-3 text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-faint">{L(M.fGetInTouch, lang)}</h4>
            <a href={CONTACT.phoneHref} className="block py-1 text-[0.89rem] text-muted transition hover:text-primary">{CONTACT.phone}</a>
            <a href={CONTACT.altHref} className="block py-1 text-[0.89rem] text-muted transition hover:text-primary">{CONTACT.alt}</a>
            <a href={`mailto:${CONTACT.email}`} className="block break-all py-1 text-[0.89rem] text-muted transition hover:text-primary">{CONTACT.email}</a>
            <div className="mt-3 flex gap-2.5">
              {[
                { href: CONTACT.linkedin, label: "LinkedIn", d: "M4.98 3.5A2.5 2.5 0 002.5 6 2.5 2.5 0 005 8.5 2.5 2.5 0 007.5 6 2.5 2.5 0 004.98 3.5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.3c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9z" },
                { href: CONTACT.github, label: "GitHub", d: "M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.4 9.4 0 015 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.02 10.02 0 0022 12.25C22 6.58 17.52 2 12 2z" },
                { href: CONTACT.x, label: "X", d: "M17.5 3h3l-6.6 7.5L21.5 21h-5.7l-4.3-5.6L6.5 21h-3l7-8L2.5 3h5.8l3.9 5.2zM16.4 19.2h1.6L7.7 4.7H6z" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-muted transition hover:border-primary hover:text-primary">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={s.d} /></svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line py-5 text-[0.8rem] text-faint sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} {L(M.copyright, lang)}</div>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="hover:text-primary">{lang === "bn" ? "প্রাইভেসি পলিসি" : "Privacy policy"}</Link>
            <Link href="/terms" className="hover:text-primary">{lang === "bn" ? "ব্যবহারের শর্ত" : "Terms of use"}</Link>
            <span>{L(M.madeIn, lang)}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
