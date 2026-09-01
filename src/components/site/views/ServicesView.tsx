"use client";

import { useApp } from "@/components/Providers";
import { M, L } from "@/lib/site";
import { PageHero, SectionHead, ServiceGrid, StepGrid, CtaBand, Wrap } from "@/components/site/Bits";

export function ServicesView() {
  const { lang } = useApp();
  return (
    <>
      <PageHero eyebrow={L(M.svcEyebrow, lang)} title={L(M.svcH, lang)} lead={L(M.svcL, lang)} />
      <section className="px-5 py-10"><Wrap><ServiceGrid /></Wrap></section>
      <section className="px-5 py-10">
        <Wrap>
          <SectionHead kicker={L(M.procK, lang)} title={L(M.procH, lang)} />
          <StepGrid />
        </Wrap>
      </section>
      <CtaBand title={L(M.svcCtaH, lang)} body={L(M.svcCtaP, lang)} />
    </>
  );
}
