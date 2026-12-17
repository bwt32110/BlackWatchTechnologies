"use client";

import Link from "next/link";
import { Ic } from "@/components/site/Icons";
import { Clouds } from "@/components/Clouds";
import { useApp } from "@/components/Providers";
import { M, L, CONTACT } from "@/lib/site";
import {
  Sparkles, SectionHead, ServiceGrid, WorkGrid, StatGrid, WhyList, OwnerCard, CtaBand, Wrap,
} from "@/components/site/Bits";

export function HomeView() {
  const { lang } = useApp();
  const trust = [
    { i: "shield", t: `${L(M.trust1, lang)} · ${CONTACT.udyam}` },
    { i: "user", t: L(M.trust2, lang) },
    { i: "grid", t: L(M.trust3, lang) },
    { i: "pin", t: L(M.trust4, lang) },
  ];

  return (
    <>
      {/* hero — bottom padding reserves room for the cloud band below it */}
      <section className="relative overflow-hidden px-5 pt-12 sm:pt-16" style={{ paddingBottom: "calc(2.5rem + var(--cloud-h))" }}>
        <Sparkles />
        <Wrap>
          <span data-anim="hero" className="chip">{L(M.heroEyebrow, lang)}</span>
          <h1 className="h-display mt-5 max-w-[24ch] text-[2.4rem] leading-[1.05] sm:text-[3.5rem]">
            <span data-anim="hero" className="block">{L(M.heroA, lang)}</span>
            <span data-anim="hero" className="block text-primary">{L(M.heroB, lang)}</span>
          </h1>
          <p data-anim="hero" className="mt-5 max-w-[58ch] text-[1.03rem] text-muted">{L(M.heroLead, lang)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link data-anim="hero" href="/contact" className="btn btn-primary !px-7 !py-3.5 !text-base">{L(M.startProject, lang)}</Link>
            <Link data-anim="hero" href="/work" className="btn btn-ghost !px-7 !py-3.5 !text-base">{L(M.seeWork, lang)}</Link>
          </div>
          <div data-anim="hero" className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-line pt-6">
            {trust.map((t) => (
              <span key={t.i} className="flex items-center gap-2 text-[0.84rem] text-muted">
                <span className="shrink-0 text-primary"><Ic k={t.i} s={17} /></span>{t.t}
              </span>
            ))}
          </div>
        </Wrap>
        <Clouds fill="var(--bg-2)" />
      </section>

      <section className="relative overflow-hidden bg-bg2 px-5 pt-16" style={{ paddingBottom: "calc(2rem + var(--cloud-h))" }}>
        <Wrap>
          <SectionHead kicker={L(M.k1, lang)} title={L(M.h1, lang)} lead={L(M.l1, lang)} />
          <ServiceGrid />
          <div data-anim="head" className="mt-6">
            <Link href="/services" className="btn btn-ghost">{L(M.exploreAll, lang)} →</Link>
          </div>
        </Wrap>
        <Clouds fill="var(--bg)" />
      </section>

      <section className="px-5 py-14"><Wrap><StatGrid /></Wrap></section>

      <section className="px-5 py-8">
        <Wrap>
          <SectionHead kicker={L(M.k2, lang)} title={L(M.h2, lang)} lead={L(M.l2, lang)} />
          <WorkGrid limit={4} />
          <div data-anim="head" className="mt-6">
            <Link href="/work" className="btn btn-ghost">{L(M.viewPortfolio, lang)} →</Link>
          </div>
        </Wrap>
      </section>

      <section className="px-5 py-14">
        <Wrap>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <SectionHead kicker={L(M.k3, lang)} title={L(M.h3, lang)} />
              <WhyList />
            </div>
            <OwnerCard quote={M.ownerQuote} />
          </div>
        </Wrap>
      </section>

      <CtaBand
        title={L(M.ctaH, lang)}
        body={L(M.ctaP, lang)}
        secondary={
          <a href={`https://wa.me/${CONTACT.wa}`} target="_blank" rel="noopener"
            className="btn !border !px-7 !py-3.5 !text-base !text-white"
            style={{ borderColor: "rgba(255,255,255,.45)", background: "transparent" }}>
            {L(M.whatsapp, lang)}
          </a>
        }
      />
    </>
  );
}
