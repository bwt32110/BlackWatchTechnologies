"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PortalNav } from "@/components/PortalNav";
import { useApp } from "@/components/Providers";
import { INTERNSHIP_TRACKS } from "@/lib/internshipData";
import { loc } from "@/lib/data";
import type { InternshipEnrollment } from "@/lib/types";
import { enrollInInternship, submitInternshipProof } from "@/app/actions/student";
import { ProjectBrief, StepLine } from "@/components/ProjectBrief";
import { stepOf } from "@/lib/student";
import { CredentialDocument } from "@/components/CertificateAndLor";

const ACTIVE_STATUSES = ["enrolled", "in_progress", "submitted"];

export function StudentDashboardView({
  name,
  isAdmin,
  enrollments,
  wanted,
}: {
  name: string;
  isAdmin: boolean;
  enrollments: InternshipEnrollment[];
  /** The course picked before log-in. It is only put first: the student still has to press apply. */
  wanted?: string;
}) {
  const { lang } = useApp();
  const router = useRouter();

  const active = enrollments.find((e) => ACTIVE_STATUSES.includes(e.status)) ?? null;
  const at = active ? stepOf(active) : 0;
  const turnedDown = !active ? enrollments.find((e) => e.status === "cancelled" && e.admin_feedback) : undefined;
  const tracks = wanted ? [...INTERNSHIP_TRACKS].sort((a, b) => Number(b.slug === wanted) - Number(a.slug === wanted)) : INTERNSHIP_TRACKS;
  const completed = enrollments.filter((e) => e.status === "completed" || e.status === "approved");

  const [expAdded, setExpAdded] = useState(active?.linkedin_experience_added ?? false);
  const [selectionUrl, setSelectionUrl] = useState(active?.selection_post_url ?? "");
  const [demoUrl, setDemoUrl] = useState(active?.demo_video_post_url ?? "");
  const [repoUrl, setRepoUrl] = useState(active?.project_repo_url ?? "");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [previewDoc, setPreviewDoc] = useState<{
    kind: "certificate" | "lor";
    enrollment: InternshipEnrollment;
  } | null>(null);

  async function handleEnroll(slug: string) {
    setBusy(true);
    setMsg(null);
    const form = new FormData();
    form.set("track", slug);
    const res = await enrollInInternship(form);
    setBusy(false);
    if (!res.ok) {
      setMsg({ type: "err", text: res.error || "Could not enroll." });
      return;
    }
    setMsg({
      type: "ok",
      text: lang === "bn" ? "আবেদন পেয়েছি। যাচাই হলে এখানেই প্রজেক্ট পাবে।" : "We have your application. Your project comes here once we have checked it.",
    });
    router.refresh();
  }

  async function saveWork(send: boolean) {
    if (!active) return;
    setBusy(true);
    setMsg(null);
    const res = await submitInternshipProof(active.id, {
      linkedin_experience_added: expAdded,
      selection_post_url: selectionUrl,
      demo_video_post_url: demoUrl,
      project_repo_url: repoUrl,
    }, send);
    setBusy(false);
    if (!res.ok) {
      setMsg({ type: "err", text: res.error || "Failed to save." });
      return;
    }
    setMsg({
      type: "ok",
      text: res.submitted
        ? lang === "bn"
          ? "পাঠানো হয়েছে। দেখে এখানেই জানাব।"
          : "Sent. We look at it and answer here."
        : lang === "bn"
          ? "প্রগতি সেভ হয়েছে।"
          : "Progress saved.",
    });
    router.refresh();
  }

  return (
    <>
      <PortalNav name={name} isAdmin={isAdmin} active="student" />

      <main className="mx-auto max-w-[1120px] space-y-8 px-4 py-10">
        <div>
          <span className="chip">
            {lang === "bn" ? "স্টুডেন্ট ও ইন্টার্নশিপ পোর্টাল" : "Student & Internship Portal"}
          </span>
          <h1 className="h-display mt-3 text-[1.9rem] sm:text-[2.4rem]">
            {lang === "bn" ? `স্বাগতম, ${name}` : `Hello, ${name}.`}
          </h1>
          <p className="mt-1 max-w-[65ch] text-sm text-muted">
            {lang === "bn"
              ? "এক সময়ে কেবল ১টি অ্যাক্টিভ ইন্টার্নশিপ করা যাবে। সব LinkedIn ধাপ সম্পন্ন হলে অ্যাডমিন ভেরিফাই করে MSME সার্টিফিকেট ও LOR দেবেন।"
              : "Only 1 active internship is allowed at a time to protect certificate validity. Complete your LinkedIn steps and demo video to unlock your MSME Certificate & LOR."}
          </p>
        </div>

        {msg && (
          <div
            className={`rounded-2xl border p-4 text-sm font-semibold ${
              msg.type === "ok"
                ? "border-ok/30 bg-ok-soft text-ok"
                : "border-crit/30 bg-crit-soft text-crit"
            }`}
          >
            {msg.text}
          </div>
        )}

        {turnedDown && (
          <div className="rounded-2xl border border-warn/40 bg-warn-soft p-4 text-sm text-warn">
            <b>{turnedDown.track_title}:</b> {turnedDown.admin_feedback}
          </div>
        )}

        {/* ── Active Internship Workspace ── */}
        {active && (
          <section className="card border border-line2 bg-surface p-6 sm:p-8" style={{ boxShadow: "var(--shadow)" }}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <div>
                <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary">
                  {lang === "bn" ? "তোমার কোর্স" : "Your course"}
                </span>
                <h2 className="h-display mt-2 text-xl text-fg">{active.track_title}</h2>
              </div>
              <span className="text-xs font-semibold text-muted">
                {active.duration_weeks} Weeks · MSME Track
              </span>
            </div>

            <div className="mt-6"><StepLine e={active} /></div>
            <ProjectBrief e={active} />

            {active.admin_feedback && (
              <div className="mt-4 rounded-xl border border-warn/40 bg-warn-soft p-3.5 text-xs text-warn">
                <b>{lang === "bn" ? "আমাদের কথা:" : "From us:"}</b> {active.admin_feedback}
              </div>
            )}

            {at >= 2 && (
            <form onSubmit={(e) => { e.preventDefault(); void saveWork(true); }} className="mt-6">
              <fieldset disabled={busy || at === 4} className="space-y-5 disabled:opacity-60">
              {/* Step 1: LinkedIn Experience */}
              <div className="rounded-2xl border border-line bg-surface2 p-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={expAdded}
                    onChange={(e) => setExpAdded(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#6d4aec]"
                  />
                  <div>
                    <div className="text-sm font-bold text-fg">
                      {lang === "bn"
                        ? "ধাপ ১: LinkedIn Experience-এ BlackWatch Technologies যোগ করেছি"
                        : "Step 1: Added BlackWatch Technologies as Internship Experience on LinkedIn"}
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      Company: <b>BlackWatch Technologies</b> · Title: <b>{active.track_title} Intern</b> · Employment type: <b>Internship</b>
                    </p>
                  </div>
                </label>
              </div>

              {/* Step 2: Selection Post */}
              <div>
                <label className="field-label" htmlFor="selection_post">
                  {lang === "bn"
                    ? "ধাপ ২: LinkedIn সিলেকশন পোস্টের লিঙ্ক (URL)"
                    : "Step 2: LinkedIn Selection Announcement Post URL"}
                </label>
                <input
                  id="selection_post"
                  type="url"
                  className="field-input"
                  value={selectionUrl}
                  onChange={(e) => setSelectionUrl(e.target.value)}
                  placeholder="https://www.linkedin.com/posts/..."
                />
              </div>

              {/* Step 3: Demo Video Post */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="demo_post">
                    {lang === "bn"
                      ? "ধাপ ৩: প্রজেক্ট ডেমো ভিডিও LinkedIn পোস্টের লিঙ্ক"
                      : "Step 3: Project Demo Video LinkedIn Post URL"}
                  </label>
                  <input
                    id="demo_post"
                    type="url"
                    className="field-input"
                    value={demoUrl}
                    onChange={(e) => setDemoUrl(e.target.value)}
                    placeholder="https://www.linkedin.com/posts/..."
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="repo_url">
                    {lang === "bn"
                      ? "প্রজেক্ট GitHub / Live লিঙ্ক (ঐচ্ছিক)"
                      : "Project GitHub / Live URL (optional)"}
                  </label>
                  <input
                    id="repo_url"
                    type="url"
                    className="field-input"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    placeholder="https://github.com/..."
                  />
                </div>
              </div>

              {at !== 4 && (
                <div className="flex flex-wrap gap-3">
                  <button type="submit" className="btn btn-primary !px-6 !py-3 !text-sm">{lang === "bn" ? "দেখতে পাঠাও" : "Send for review"}</button>
                  <button type="button" onClick={() => void saveWork(false)} className="btn btn-ghost !px-6 !py-3 !text-sm">{lang === "bn" ? "রেখে দাও" : "Save for later"}</button>
                </div>
              )}
              </fieldset>
            </form>
            )}
          </section>
        )}

        {/* ── Completed Certificates & LORs ── */}
        {completed.length > 0 && (
          <section className="space-y-4">
            <h2 className="h-display text-xl text-fg">
              {lang === "bn" ? "আপনার সার্টিফিকেট ও LOR" : "Your Issued Certificates & LORs"}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {completed.map((enr) => (
                <div key={enr.id} className="card border border-ok/30 bg-surface p-5">
                  <span className="rounded-full bg-ok-soft px-2.5 py-0.5 text-xs font-bold text-ok">
                    VERIFIED & ISSUED
                  </span>
                  <h3 className="h-display mt-2 text-lg text-fg">{enr.track_title}</h3>
                  <p className="mt-1 text-xs text-muted">
                    Cert ID: <b>{enr.certificate_code}</b> · LOR ID: <b>{enr.lor_code}</b>
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewDoc({ kind: "certificate", enrollment: enr })}
                      className="btn btn-primary !px-4 !py-2 !text-xs"
                    >
                      View / Print Certificate
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewDoc({ kind: "lor", enrollment: enr })}
                      className="btn btn-ink !px-4 !py-2 !text-xs"
                    >
                      View / Print LOR
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Available Tracks (Locked if an active internship exists) ── */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="h-display text-xl text-fg">
              {lang === "bn" ? "উপলব্ধ ইন্টার্নশিপ ট্র্যাক" : "Available Internship Tracks"}
            </h2>
            {active && (
              <span className="rounded-full bg-warn-soft px-3 py-1 text-xs font-bold text-warn">
                {lang === "bn"
                  ? "অ্যাক্টিভ ইন্টার্নশিপ চলমান — নতুন এনরোলমেন্ট লক করা আছে"
                  : "Locked while your current internship is active"}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {tracks.map((tr) => {
              const isCurrent = active?.track_slug === tr.slug;
              return (
                <div key={tr.slug} className="card flex flex-col justify-between border border-line bg-surface p-5">
                  <div>
                    <span className="rounded-full bg-surface2 px-2.5 py-0.5 text-xs font-bold text-primary">
                      {tr.category} · {tr.durationWeeks} Weeks
                    </span>
                    <h3 className="h-display mt-2.5 text-lg text-fg">{loc(tr.title, lang)}</h3>
                    <p className="mt-1.5 text-xs text-muted">{loc(tr.summary, lang)}</p>
                  </div>
                  <div className="mt-4">
                    {isCurrent ? (
                      <span className="inline-block rounded-full bg-ok-soft px-3 py-1.5 text-xs font-bold text-ok">
                        Currently Active
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={Boolean(active) || busy}
                        onClick={() => handleEnroll(tr.slug)}
                        className={`btn w-full !py-2.5 !text-xs ${
                          active ? "btn-ghost opacity-50 cursor-not-allowed" : "btn-primary"
                        }`}
                      >
                        {active
                          ? lang === "bn"
                            ? "লকড (১টি ইন্টার্নশিপ চলছে)"
                            : "Locked (1 Active Internship Running)"
                          : lang === "bn"
                            ? "জয়েন করুন →"
                            : "Join This Internship →"}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {previewDoc && previewDoc.enrollment.certificate_code && previewDoc.enrollment.lor_code && (
        <CredentialDocument
          kind={previewDoc.kind}
          studentName={name}
          trackTitle={previewDoc.enrollment.track_title}
          durationWeeks={previewDoc.enrollment.duration_weeks}
          code={
            previewDoc.kind === "certificate"
              ? previewDoc.enrollment.certificate_code
              : previewDoc.enrollment.lor_code
          }
          issuedAt={previewDoc.enrollment.issued_at || previewDoc.enrollment.updated_at}
          onClose={() => setPreviewDoc(null)}
        />
      )}
    </>
  );
}
