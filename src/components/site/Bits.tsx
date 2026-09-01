"use client";

import Link from "next/link";
import { Ic } from "@/components/site/Icons";
import { useApp } from "@/components/Providers";
import { SERVICES, loc } from "@/lib/data";
import { M, L, WORK, STATS, PROCESS, WHY, CONTACT } from "@/lib/site";
import type { Loc } from "@/lib/data";

export function Sparkles() {
  const pts = [
    { top: "14%", left: "6%", s: 14 },
    { top: "28%", right: "8%", s: 10 },
    { top: "64%", left: "3%", s: 9 },
    { top: "50%", right: "4%", s: 13 },
  ];
  return (
    <>
      {pts.map((p, i) => (
        <span key={i} className="sparkle" data-sparkle style={p} aria-hidden>
          <svg width={p.s} height={p.s} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.5l2.3 6.1 6.2 2.3-6.2 2.3-2.3 6.3-2.3-6.3-6.2-2.3 6.2-2.3L12 2.5z" />
          </svg>
        </span>
      ))}
    </>
  );
}

/** Page hero used by every inner marketing page. */
export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <section className="relative overflow-hidden px-5 pb-6 pt-12 sm:pt-16">
      <Sparkles />
      <div className="mx-auto max-w-[1140px]">
        <span data-anim="hero" className="chip">{eyebrow}</span>
        <h1 data-anim="hero" className="h-display mt-5 max-w-[19ch] text-[2.1rem] leading-[1.07] sm:text-[3.1rem]">
          {title}
        </h1>
        {lead && <p data-anim="hero" className="mt-4 max-w-[60ch] text-[1.02rem] text-muted">{lead}</p>}
      </div>
    </section>
  );
}

export function SectionHead({ kicker, title, lead, center }: { kicker?: string; title: string; lead?: string; center?: boolean }) {
  return (
    <div data-anim="head" className={`mb-9 max-w-[64ch] ${center ? "mx-auto text-center" : ""}`}>
      {kicker && <span className="text-[0.76rem] font-extrabold tracking-[0.04em] text-primary">{kicker}</span>}
      <h2 className="h-display mt-3 text-[1.8rem] sm:text-[2.4rem]">{title}</h2>
      {lead && <p className="mt-3 text-muted">{lead}</p>}
    </div>
  );
}

export function ServiceGrid({ withPrices = true }: { withPrices?: boolean }) {
  const { lang } = useApp();
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICES.filter((s) => s.key !== "advice").map((s) => (
        <div key={s.key} data-anim="card" className="card p-6">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-soft text-primary">
            <Ic k={s.key} s={19} />
          </span>
          <h3 className="h-display mt-4 text-[1.12rem]">{loc(s.name, lang)}</h3>
          <p className="mt-2 min-h-[2.6em] text-sm text-muted">{loc(s.blurb, lang)}</p>
          {withPrices && <p className="mt-4 font-bold text-primary">{loc(s.price, lang)}</p>}
        </div>
      ))}
    </div>
  );
}

export function WorkGrid({ limit }: { limit?: number }) {
  const { lang } = useApp();
  const items = limit ? WORK.slice(0, limit) : WORK;
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {items.map((w) => (
        <div key={w.n} data-anim="card" className="card group overflow-hidden p-0">
          <div className="relative aspect-[16/10] border-b border-line">
            <div className="flex h-7 items-center gap-1.5 border-b border-line bg-surface2 px-3">
              <i className="h-[7px] w-[7px] rounded-full bg-line2" />
              <i className="h-[7px] w-[7px] rounded-full bg-line2" />
              <i className="h-[7px] w-[7px] rounded-full bg-line2" />
              <u className="ml-2 text-[0.6rem] font-semibold not-italic text-faint">
                {w.u ? w.u.replace("https://", "") : CONTACT.site}
              </u>
            </div>
            <div className="absolute inset-x-0 bottom-0 top-7 grid place-items-center px-5" style={{ background: w.g }}>
              <b className="text-center text-[1.45rem] font-extrabold tracking-[-0.02em] text-white" style={{ textShadow: "0 2px 14px rgba(0,0,0,.24)" }}>
                {w.n}
              </b>
            </div>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.1em] text-primary">{L(w.c, lang)}</span>
            <h3 className="h-display mt-2 text-[1.12rem]">{w.n}</h3>
            <p className="mt-1.5 flex-1 text-[0.88rem] text-muted">{L(w.d, lang)}</p>
            {w.u ? (
              <a href={w.u} target="_blank" rel="noopener" className="mt-3.5 inline-flex items-center gap-1.5 text-[0.85rem] font-bold text-primary">
                {L(M.visitLive, lang)}
                <span className="transition-transform group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"><Ic k="arrow" s={13} /></span>
              </a>
            ) : (
              <span className="mt-3.5 text-[0.85rem] font-semibold text-faint">{L(M.privateProj, lang)}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export function StatGrid() {
  const { lang } = useApp();
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {STATS.map((s) => (
        <div key={s.s + String(s.v)} data-anim="card" className="card p-5">
          <div className="text-[2.1rem] font-extrabold leading-none tabular-nums text-primary">
            <span data-count={s.v}>{s.v}</span>{s.s}
          </div>
          <div className="mt-2 text-[0.84rem] text-muted">{L(s.l, lang)}</div>
        </div>
      ))}
    </div>
  );
}

export function StepGrid() {
  const { lang } = useApp();
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {PROCESS.map((p) => (
        <div key={p.n} data-anim="card" className="card p-5">
          <span className="text-[0.78rem] font-extrabold text-primary">{p.n}</span>
          <h3 className="h-display mt-3 text-[1.05rem]">{L(p.h, lang)}</h3>
          <p className="mt-2 text-sm text-muted">{L(p.p, lang)}</p>
        </div>
      ))}
    </div>
  );
}

export function WhyList() {
  const { lang } = useApp();
  return (
    <div data-anim="card" className="card px-6 py-2">
      {WHY.map((w, i) => (
        <div key={w.i} className={`flex gap-4 py-5 ${i < WHY.length - 1 ? "border-b border-line" : ""}`}>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"><Ic k={w.i} s={18} /></span>
          <div>
            <h3 className="h-display text-[1.04rem]">{L(w.h, lang)}</h3>
            <p className="mt-1 text-[0.89rem] text-muted">{L(w.p, lang)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function OwnerCard({ quote }: { quote: Loc }) {
  const { lang } = useApp();
  return (
    <div data-anim="card" className="card p-6">
      <div className="mb-4 flex items-center gap-4">
        <span className="grid h-13 w-13 place-items-center rounded-2xl bg-primary text-[1.25rem] font-extrabold text-white" style={{ width: 52, height: 52 }}>DS</span>
        <span>
          <b className="block text-[1.02rem] font-extrabold">Debjit Sarkar</b>
          <span className="text-[0.84rem] text-muted">{L(M.ownerRole, lang)}</span>
        </span>
      </div>
      <blockquote className="text-[1.02rem] leading-relaxed text-fg">{L(quote, lang)}</blockquote>
      <div className="mt-4 text-[0.78rem] leading-7 text-muted">
        BlackWatch Technologies · {L(M.regDesc, lang).split("·").pop()?.trim()}
        <br />Udyam <b className="text-primary">{CONTACT.udyam}</b>
      </div>
    </div>
  );
}

export function RegCard() {
  const { lang } = useApp();
  return (
    <div data-anim="card" className="card flex flex-wrap items-center gap-5 border-line2 p-6" style={{ background: "var(--primary-soft)" }}>
      <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-primary text-white" style={{ width: 52, height: 52 }}><Ic k="shield" s={25} /></span>
      <div>
        <div className="text-[0.68rem] font-extrabold uppercase tracking-[0.1em] text-muted">{L(M.regLabel, lang)}</div>
        <div className="mt-0.5 text-[1.14rem] font-extrabold text-primary">{CONTACT.udyam}</div>
        <div className="mt-0.5 text-[0.83rem] text-muted">{L(M.regDesc, lang)}</div>
      </div>
    </div>
  );
}

export function CtaBand({ title, body, secondary }: { title: string; body: string; secondary?: React.ReactNode }) {
  const { lang } = useApp();
  return (
    <section className="px-5 py-14">
      <div data-anim="card" className="mx-auto max-w-[1140px] overflow-hidden rounded-[20px] bg-primary px-8 py-12 text-center" style={{ boxShadow: "var(--shadow)" }}>
        <h2 className="h-display text-[1.7rem] !text-white sm:text-[2.3rem]">{title}</h2>
        <p className="mx-auto mt-3 max-w-[52ch]" style={{ color: "#E4DBFF" }}>{body}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn !bg-white !px-7 !py-3.5 !text-base !text-primary">{L(M.startProject, lang)}</Link>
          {secondary}
        </div>
      </div>
    </section>
  );
}

export function Wrap({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1140px] px-5 ${className}`}>{children}</div>;
}
