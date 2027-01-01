"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createDemoBooking } from "@/app/actions/projects";
import { PortalNav } from "@/components/PortalNav";
import { NewProjectForm } from "@/components/NewProjectForm";
import { ClientProjectCard } from "@/components/ClientProjectCard";
import { Reg, Sparkles } from "@/components/Brand";
import { useApp } from "@/components/Providers";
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
  const { t } = useApp();
  const router = useRouter();

  // A demo asked for just before Google log-in waits in this tab (see BookDemoModal).
  useEffect(() => {
    const raw = sessionStorage.getItem("bw_demo");
    if (!raw) return;
    sessionStorage.removeItem("bw_demo");
    try {
      void createDemoBooking(JSON.parse(raw)).then((res) => res.ok && router.refresh());
    } catch { /* not ours */ }
  }, [router]);

  return (
    <>
      <PortalNav name={fullName} isAdmin={isAdmin} active="dashboard" />

      <main className="relative mx-auto w-full max-w-[1120px] px-4 pb-24 pt-10">
        <Sparkles />
        <div className="mb-9">
          <span className="chip">{t("dash.eyebrow")}</span>
          <h1 className="h-display mt-4 text-[2.2rem] leading-[1.08]">
            {t("dash.hello", { name: firstName })}
          </h1>
          <p className="mt-2 max-w-[56ch] text-muted">{t("dash.sub")}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <NewProjectForm />

          <div>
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
                  <ClientProjectCard key={p.id} p={p} />
                ))}
              </div>
            )}

            <div className="mt-6">
              <Reg />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
