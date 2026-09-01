"use client";

import { useApp } from "@/components/Providers";
import { M, L, ABOUT_PARAS, PRINCIPLES } from "@/lib/site";
import { PageHero, SectionHead, RegCard, OwnerCard, CtaBand, Wrap } from "@/components/site/Bits";

export function AboutView() {
  const { lang } = useApp();
  return (
    <>
      <PageHero eyebrow={L(M.aboutEyebrow, lang)} title={L(M.aboutH, lang)} />

      <section className="px-5 py-8">
        <Wrap>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div data-anim="head" className="max-w-[64ch]">
              {ABOUT_PARAS.map((p, i) => (
                <p key={i} className="mb-4 text-[1rem] leading-[1.78] text-muted"
                  dangerouslySetInnerHTML={{ __html: L(p, lang) }} />
              ))}
            </div>
            <div className="flex flex-col gap-4">
              <RegCard />
              <OwnerCard quote={M.ownerQuoteShort} />
            </div>
          </div>
        </Wrap>
      </section>

      <section className="px-5 py-12">
        <Wrap>
          <SectionHead kicker={L(M.opsK, lang)} title={L(M.opsH, lang)} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {PRINCIPLES.map((p) => (
              <div key={p.n} data-anim="card" className="card p-6">
                <span className="text-[0.78rem] font-extrabold text-primary">{p.n}</span>
                <h3 className="h-display mt-3 text-[1.08rem]">{L(p.h, lang)}</h3>
                <p className="mt-2 text-[0.88rem] text-muted">{L(p.p, lang)}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <CtaBand title={L(M.aboutCtaH, lang)} body={L(M.aboutCtaP, lang)} />
    </>
  );
}
