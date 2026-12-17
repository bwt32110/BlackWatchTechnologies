"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { PortalNav } from "@/components/PortalNav";
import { AdminProjectCard } from "@/components/AdminProjectCard";
import { Sparkles } from "@/components/Brand";
import { useApp } from "@/components/Providers";
import { STATUSES, loc } from "@/lib/data";
import type { InternshipEnrollment, Project } from "@/lib/types";
import { adminReviewEnrollment } from "@/app/actions/student";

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
  const router = useRouter();
  const [tab, setTab] = useState<"projects" | "students">("projects");
  const [filter, setFilter] = useState<string | null>(null);
  const [feedbackMap, setFeedbackMap] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);

  const count = (k: string) => projects.filter((p) => p.status === k).length;

  const stats = useMemo(
    () => [
      { label: t("admin.newRequests"), value: count("new") },
      { label: t("admin.active"), value: projects.filter((p) => ACTIVE.includes(p.status)).length },
      { label: t("admin.delivered"), value: count("delivered") },
      { label: "Student Submissions", value: enrollments.filter((e) => e.status === "submitted").length },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [projects, enrollments, lang]
  );

  const shown = filter ? projects.filter((p) => p.status === filter) : projects;

  async function handleReview(id: string, action: "approve" | "request_changes") {
    setBusyId(id);
    await adminReviewEnrollment(id, action, feedbackMap[id] ?? "");
    setBusyId(null);
    router.refresh();
  }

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
              enrollments.map((enr) => (
                <div key={enr.id} className="card space-y-3 border border-line bg-surface p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[0.7rem] font-bold text-primary">
                        {enr.status.toUpperCase()}
                      </span>
                      <h3 className="h-display mt-2 text-lg text-fg">{enr.student_name || "Student"}</h3>
                      <p className="text-xs text-muted">
                        {enr.student_email} · {enr.college || "College N/A"}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-fg">{enr.track_title}</span>
                  </div>

                  <div className="space-y-1 rounded-xl bg-surface2 p-3 text-xs">
                    <div>
                      LinkedIn Experience Added:{" "}
                      <b>{enr.linkedin_experience_added ? "Yes ✓" : "Not yet"}</b>
                    </div>
                    <div>
                      Selection Post:{" "}
                      {enr.selection_post_url ? (
                        <a href={enr.selection_post_url} target="_blank" rel="noreferrer" className="font-semibold text-primary underline">
                          Open Link ↗
                        </a>
                      ) : (
                        <span className="text-faint">Pending</span>
                      )}
                    </div>
                    <div>
                      Demo Video Post:{" "}
                      {enr.demo_video_post_url ? (
                        <a href={enr.demo_video_post_url} target="_blank" rel="noreferrer" className="font-semibold text-primary underline">
                          Open Link ↗
                        </a>
                      ) : (
                        <span className="text-faint">Pending</span>
                      )}
                    </div>
                    {enr.project_repo_url && (
                      <div>
                        Project Repo/Live:{" "}
                        <a href={enr.project_repo_url} target="_blank" rel="noreferrer" className="font-semibold text-primary underline">
                          Open Link ↗
                        </a>
                      </div>
                    )}
                  </div>

                  {enr.certificate_code ? (
                    <div className="rounded-xl bg-ok-soft p-3 text-xs font-semibold text-ok">
                      Issued: {enr.certificate_code} · {enr.lor_code}
                    </div>
                  ) : (
                    <div className="space-y-2 pt-1">
                      <input
                        type="text"
                        className="field-input !py-2 !text-xs"
                        placeholder="Optional feedback for student..."
                        value={feedbackMap[enr.id] ?? enr.admin_feedback ?? ""}
                        onChange={(e) =>
                          setFeedbackMap((m) => ({ ...m, [enr.id]: e.target.value }))
                        }
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={busyId === enr.id}
                          onClick={() => handleReview(enr.id, "approve")}
                          className="btn btn-primary flex-1 !py-2 !text-xs"
                        >
                          Approve &amp; Issue Cert + LOR
                        </button>
                        <button
                          type="button"
                          disabled={busyId === enr.id}
                          onClick={() => handleReview(enr.id, "request_changes")}
                          className="btn btn-ghost !py-2 !text-xs"
                        >
                          Request Changes
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))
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
