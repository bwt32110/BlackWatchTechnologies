"use client";

import { useMemo, useState } from "react";
import { PortalNav } from "@/components/PortalNav";
import { AdminProjectCard } from "@/components/AdminProjectCard";
import { Sparkles } from "@/components/Brand";
import { useApp } from "@/components/Providers";
import { STATUSES, loc } from "@/lib/data";
import type { InternshipEnrollment, Project } from "@/lib/types";
import { AdminStudentCard } from "@/components/AdminStudentCard";
import { stepOf } from "@/lib/student";

/** What needs us comes first: new applications and sent work, then the rest, finished last. */
const order = (e: InternshipEnrollment) => (e.status === "cancelled" ? 9 : [0, 1, 4, 4, 0, 8][stepOf(e)]);

const ACTIVE = ["in_review", "demo_scheduled", "quoted", "confirmed", "in_progress"];

export function AdminView({
  email,
  projects,
  enrollments,
}: {
  email: string;
  projects: Project[];
  enrollments: InternshipEnrollment[];
}) {
  const { t, lang } = useApp();
  const [tab, setTab] = useState<"projects" | "students">("projects");
  const [filter, setFilter] = useState<string | null>(null);

  const count = (k: string) => projects.filter((p) => p.status === k).length;

  const stats = useMemo(
    () => [
      { label: t("admin.newRequests"), value: count("new") },
      { label: t("admin.active"), value: projects.filter((p) => ACTIVE.includes(p.status)).length },
      { label: t("admin.delivered"), value: count("delivered") },
      { label: lang === "bn" ? "ছাত্র অপেক্ষায়" : "Students waiting for us", value: enrollments.filter((e) => e.status !== "cancelled" && [0, 1, 4].includes(stepOf(e))).length },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [projects, enrollments, lang]
  );

  const shown = filter ? projects.filter((p) => p.status === filter) : projects;

  return (
    <>
      <PortalNav name={email} isAdmin active="admin" />

      <main className="relative mx-auto w-full max-w-[1120px] px-4 pb-24 pt-10">
        <Sparkles />
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="chip">{t("admin.eyebrow")}</span>
            <h1 className="h-display mt-4 text-[2.2rem] leading-[1.08]">{t("admin.title")}</h1>
            <p className="mt-2 max-w-[68ch] text-muted">{t("admin.sub")}</p>
          </div>

          <div className="flex gap-2 rounded-full border border-line bg-surface p-1">
            <button
              type="button"
              onClick={() => setTab("projects")}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                tab === "projects" ? "bg-primary text-primary-fg" : "text-muted hover:text-fg"
              }`}
            >
              Client Projects ({projects.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("students")}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                tab === "students" ? "bg-primary text-primary-fg" : "text-muted hover:text-fg"
              }`}
            >
              Student Internships ({enrollments.length})
            </button>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="card p-5">
              <div className="h-display text-[1.9rem] tabular-nums">{s.value}</div>
              <div className="mt-1 text-[0.82rem] text-muted">{s.label}</div>
            </div>
          ))}
        </div>

        {tab === "projects" ? (
          <>
            <div className="mb-6 flex flex-wrap gap-2">
              <Chip label={t("admin.all")} active={!filter} onClick={() => setFilter(null)} />
              {STATUSES.map((s) => (
                <Chip
                  key={s.key}
                  label={`${loc(s.label, lang)} (${count(s.key)})`}
                  active={filter === s.key}
                  onClick={() => setFilter(s.key)}
                />
              ))}
            </div>

            {shown.length === 0 ? (
              <div className="card p-6 text-sm text-muted">
                {filter ? t("admin.noneFiltered") : t("admin.none")}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {shown.map((p) => (
                  <AdminProjectCard key={p.id} p={p} />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {enrollments.length === 0 ? (
              <div className="card p-6 text-sm text-muted">No student internship enrollments yet.</div>
            ) : (
              [...enrollments].sort((a, b) => order(a) - order(b)).map((enr) => <AdminStudentCard key={`${enr.id}-${enr.updated_at}`} e={enr} />)
            )}
          </div>
        )}
      </main>
    </>
  );
}

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="rounded-full border px-3.5 py-1.5 text-[0.78rem] font-semibold transition"
      style={{
        borderColor: active ? "var(--primary)" : "var(--border-strong)",
        background: active ? "var(--primary-soft)" : "var(--surface)",
        color: active ? "var(--primary)" : "var(--fg-muted)",
      }}
    >
      {label}
    </button>
  );
}
