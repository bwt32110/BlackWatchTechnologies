"use client";

import Link from "next/link";
import { useState } from "react";
import { Ic } from "@/components/site/Icons";
import { useApp } from "@/components/Providers";
import { M, L, CONTACT } from "@/lib/site";
import { SERVICES, loc } from "@/lib/data";
import { PageHero, Wrap } from "@/components/site/Bits";

export function ContactView({ signedIn }: { signedIn: boolean }) {
  const { lang, t } = useApp();
  const [f, setF] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  const service = f.service || loc(SERVICES[0].name, lang);
  const body =
    `New project enquiry — BlackWatch Technologies\n\nName: ${f.name || "(no name)"}\n` +
    `Email: ${f.email}\nPhone: ${f.phone}\nService: ${service}\n\nBrief:\n${f.message}`;

  const lines = [
    { i: "phone", l: L(M.cPhone, lang), v: CONTACT.phone, href: CONTACT.phoneHref, sub: `${L(M.cAlt, lang)} · ${CONTACT.alt}` },
    { i: "mail", l: L(M.cEmail, lang), v: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { i: "wa", l: L(M.cWa, lang), v: CONTACT.phone, href: `https://wa.me/${CONTACT.wa}` },
    { i: "globe", l: L(M.cWeb, lang), v: CONTACT.site, href: `https://www.${CONTACT.site}` },
    { i: "pin", l: L(M.cBased, lang), v: L(M.trust4, lang), href: null, sub: CONTACT.udyam },
  ];

  return (
    <>
      <PageHero eyebrow={L(M.contactEyebrow, lang)} title={L(M.contactH, lang)} lead={L(M.contactL, lang)} />

      <section className="px-5 py-10">
        <Wrap>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[0.85fr_1.15fr]">
            <div data-anim="card" className="card p-6">
              {lines.map((c, i) => {
                const inner = (
                  <>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"><Ic k={c.i} s={17} /></span>
                    <span className="min-w-0">
                      <span className="block text-[0.66rem] font-extrabold uppercase tracking-[0.1em] text-faint">{c.l}</span>
                      <span className="mt-0.5 block break-words text-[0.95rem] font-semibold">{c.v}</span>
                      {c.sub && <span className="mt-0.5 block text-[0.82rem] font-medium text-muted">{c.sub}</span>}
                    </span>
                  </>
                );
                const cls = `flex items-start gap-3.5 py-3.5 ${i < lines.length - 1 ? "border-b border-line" : ""}`;
                return c.href ? (
                  <a key={c.i} href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                    className={`${cls} transition hover:text-primary`}>{inner}</a>
                ) : (
                  <div key={c.i} className={cls}>{inner}</div>
                );
              })}
            </div>

            <div data-anim="card" className="card p-6">
              <div className="mb-4">
                <label className="field-label" htmlFor="c-name">{L(M.fName, lang)}</label>
                <input id="c-name" className="field-input" value={f.name} onChange={set("name")} placeholder="Jane Founder" />
              </div>
              <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="c-email">{t("login.email")}</label>
                  <input id="c-email" type="email" className="field-input" value={f.email} onChange={set("email")} placeholder="you@company.com" />
                </div>
                <div>
                  <label className="field-label" htmlFor="c-phone">{L(M.fPhone, lang)}</label>
                  <input id="c-phone" className="field-input" value={f.phone} onChange={set("phone")} placeholder="+91 …" />
                </div>
              </div>
              <div className="mb-4">
                <label className="field-label" htmlFor="c-service">{L(M.fService, lang)}</label>
                <select id="c-service" className="field-input" value={service} onChange={set("service")}>
                  {SERVICES.map((s) => <option key={s.key}>{loc(s.name, lang)}</option>)}
                </select>
              </div>
              <div className="mb-4">
                <label className="field-label" htmlFor="c-msg">{L(M.fBrief, lang)}</label>
                <textarea id="c-msg" rows={5} className="field-input" value={f.message} onChange={set("message")} placeholder={L(M.fBriefPh, lang)} />
              </div>
              <div className="flex flex-wrap gap-3">
                <a className="btn btn-primary" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Project enquiry — BlackWatch")}&body=${encodeURIComponent(body)}`}>
                  {L(M.sendEmail, lang)}
                </a>
                <a className="btn !text-white" style={{ background: "var(--ok)" }} target="_blank" rel="noopener"
                  href={`https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(body)}`}>
                  {L(M.sendWa, lang)}
                </a>
              </div>
              <p className="mt-4 text-[0.78rem] leading-relaxed text-faint">{L(M.formNote, lang)}</p>

              <div className="mt-5 rounded-2xl border border-line2 bg-surface2 p-4">
                <p className="text-[0.86rem] text-muted">{L(M.orPortal, lang)}</p>
                <Link href={signedIn ? "/dashboard" : "/signup"} className="btn btn-ghost mt-3 !py-2 !text-[0.82rem]">
                  {L(signedIn ? M.myPortal : M.clientLogin, lang)} →
                </Link>
              </div>
            </div>
          </div>
        </Wrap>
      </section>
    </>
  );
}
