"use client";

import { useApp } from "@/components/Providers";
import { M, L } from "@/lib/site";
import { PageHero, WorkGrid, CtaBand, Wrap } from "@/components/site/Bits";

export function WorkView() {
  const { lang } = useApp();
  return (
    <>
      <PageHero eyebrow={L(M.workEyebrow, lang)} title={L(M.workH, lang)} lead={L(M.workL, lang)} />
      <section className="px-5 py-10">
        <Wrap>
          <WorkGrid />
          <p data-anim="head" className="mt-6 max-w-[80ch] text-[0.8rem] leading-relaxed text-faint">
            {L(M.workNote, lang)}
          </p>
        </Wrap>
      </section>
      <CtaBand title={L(M.workCtaH, lang)} body={L(M.workCtaP, lang)} />
    </>
  );
}
