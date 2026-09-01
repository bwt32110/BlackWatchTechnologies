"use client";

import { PortalNav } from "@/components/PortalNav";
import { NewProjectForm } from "@/components/NewProjectForm";
import { ClientProjectCard } from "@/components/ClientProjectCard";
import { Reg, Sparkles } from "@/components/Brand";
import { useApp } from "@/components/Providers";
import { useGsap, revealOnScroll, EASE } from "@/lib/motion";
import gsap from "gsap";
import type { Project } from "@/lib/types";

export function DashboardView({
  fullName,
  firstName,
  isAdmin,
  projects,
}: {
  fullName: string;
  firstName: string;
  isAdmin: boolean;
  projects: Project[];
}) {
  const { t, lang } = useApp();

  const scope = useGsap<HTMLDivElement>(({ q }) => {
    const tl = gsap.timeline({ defaults: { ease: EASE, duration: 0.6 } });
    tl.fromTo(q("[data-anim='nav']"), { autoAlpha: 0, y: -16 }, { autoAlpha: 1, y: 0, duration: 0.5 })
      .fromTo(q("[data-anim='head']"), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, stagger: 0.08 }, "-=0.2")
      .fromTo(q("[data-anim='form']"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.7 }, "-=0.35")
      .fromTo(q("[data-anim='side']"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6 }, "-=0.5");

    revealOnScroll(q("[data-anim='pcard']"), { stagger: 0.08, y: 26 });
  }, [lang, projects.length]);

  return (
    <div ref={scope}>
      <div data-anim="nav">
        <PortalNav name={fullName} isAdmin={isAdmin} active="dashboard" />
      </div>

      <main className="relative mx-auto w-full max-w-[1120px] px-4 pb-24 pt-10">
        <Sparkles />
        <div className="mb-9">
          <span data-anim="head" className="chip">{t("dash.eyebrow")}</span>
          <h1 data-anim="head" className="h-display mt-4 text-[2.2rem] leading-[1.08]">
            {t("dash.hello", { name: firstName })}
          </h1>
          <p data-anim="head" className="mt-2 max-w-[56ch] text-muted">{t("dash.sub")}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div data-anim="form">
            <NewProjectForm />
          </div>

          <div data-anim="side">
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="h-display text-[1.2rem]">{t("dash.yourProjects")}</h2>
              <span className="text-[0.78rem] font-semibold text-faint">
                {projects.length} {t("dash.total")}
              </span>
            </div>

            {projects.length === 0 ? (
              <div className="card p-6 text-sm text-muted">{t("dash.empty")}</div>
            ) : (
              <div className="flex flex-col gap-4">
                {projects.map((p) => (
                  <div key={p.id} data-anim="pcard">
                    <ClientProjectCard p={p} />
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6">
              <Reg />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
