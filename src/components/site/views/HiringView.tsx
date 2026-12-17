"use client";

import { useApp } from "@/components/Providers";
import { M, L, CONTACT } from "@/lib/site";
import { PageHero, Wrap } from "@/components/site/Bits";

function mailto(role: string) {
  return (
    "mailto:" + CONTACT.email +
    "?subject=" + encodeURIComponent("Application — " + role) +
    "&body=" + encodeURIComponent(
      "Hi BlackWatch,\n\nI'd like to apply for " + role +
      ".\n\nName:\nLocation:\nLink to CV / portfolio:\nA bit about me:\n")
  );
}

export function HiringView() {
  const { lang } = useApp();
  return (
    <>
      <PageHero eyebrow={L(M.hireEyebrow, lang)} title={L(M.hireH, lang)} lead={L(M.hireL, lang)} />

      <section className="px-5 py-10">
        <Wrap>
          {/* open role */}
          <div data-anim="card" className="card border-primary p-7" style={{ boxShadow: "var(--shadow)" }}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="h-display text-[1.35rem]">{L(M.salesTitle, lang)}</h3>
              <span className="rounded-full px-3.5 py-1.5 text-[0.68rem] font-extrabold"
                style={{ background: "var(--ok-soft)", color: "var(--ok)" }}>
                {L(M.salesBadge, lang)}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {[M.salesM1, M.salesM2, M.salesM3].map((m, i) => (
                <span key={i} className="rounded-full border border-line bg-surface2 px-3 py-1.5 text-[0.72rem] font-semibold text-muted">
                  {L(m, lang)}
                </span>
              ))}
            </div>
            <p className="mt-4 text-[0.94rem] text-muted">{L(M.salesDesc, lang)}</p>

            <div className="mt-5 flex flex-wrap items-center gap-5 rounded-2xl border border-line2 p-5" style={{ background: "var(--primary-soft)" }}>
              <div className="text-[2.4rem] font-extrabold leading-none text-primary">15%</div>
              <div className="flex-1 text-[0.88rem] text-muted">
                <b className="text-fg">{L(M.commissionA, lang)}</b>
                <br />{L(M.commissionB, lang)}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a href={mailto("Sales & Business Development (commission)")} className="btn btn-primary">{L(M.applyRole, lang)}</a>
              <a href={`https://wa.me/${CONTACT.wa}?text=${encodeURIComponent("Hi BlackWatch, I'm interested in the Sales & Business Development (commission) role.")}`}
                target="_blank" rel="noopener" className="btn !text-white" style={{ background: "var(--ok)" }}>
                {L(M.askWa, lang)}
              </a>
            </div>
          </div>

          {/* upcoming roles */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { t: M.engRoles, d: M.engDesc, c: M.joinTalent, r: "the engineering talent list" },
              { t: M.designRoles, d: M.designDesc, c: M.registerInterest, r: "a design / internship role" },
            ].map((role, i) => (
              <div key={i} data-anim="card" className="card p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="h-display text-[1.15rem]">{L(role.t, lang)}</h3>
                  <span className="rounded-full border border-line bg-surface2 px-3 py-1.5 text-[0.68rem] font-extrabold text-muted">
                    {L(M.comingSoon, lang)}
                  </span>
                </div>
                <p className="mt-3 text-[0.9rem] text-muted">{L(role.d, lang)}</p>
                <a href={mailto(role.r)} className="btn btn-ghost mt-5">{L(role.c, lang)}</a>
              </div>
            ))}
          </div>
        </Wrap>
      </section>
    </>
  );
}
