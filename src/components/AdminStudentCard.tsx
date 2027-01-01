"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/components/Providers";
import { StepLine } from "@/components/ProjectBrief";
import { trackBySlug } from "@/lib/internshipData";
import { webLink } from "@/lib/safe";
import { draftBrief, stepOf } from "@/lib/student";
import type { InternshipEnrollment } from "@/lib/types";
import { adminCvLink, adminReviewEnrollment, adminSendProject, adminTurnDown } from "@/app/actions/student";

/** One student: who they are, where they are, and the one thing to do next. */
export function AdminStudentCard({ e }: { e: InternshipEnrollment }) {
  const { lang } = useApp();
  const t = (en: string, bn: string) => (lang === "bn" ? bn : en);
  const router = useRouter();
  const [busy, start] = useTransition();
  const [err, setErr] = useState("");
  const at = stepOf(e);
  const track = trackBySlug(e.track_slug);
  const draft = track ? draftBrief(track) : { title: e.track_title, brief: "" };
  const [edit, setEdit] = useState(at === 0 || at === 1);
  const [title, setTitle] = useState(e.project_title ?? draft.title);
  const [brief, setBrief] = useState(e.project_brief ?? draft.brief);
  const [due, setDue] = useState(e.project_due ?? "");
  const [note, setNote] = useState("");
  const closed = e.status === "cancelled";

  const run = (job: () => Promise<{ ok: boolean; error?: string }>) =>
    start(async () => {
      setErr("");
      const res = await job().catch(() => ({ ok: false, error: undefined }));
      if (!res.ok) return setErr(res.error ?? t("That did not save. Try again.", "জমা হয়নি। আবার চেষ্টা করুন।"));
      setEdit(false); setNote("");
      router.refresh();
    });

  async function openCv() {
    const { url } = await adminCvLink(e.id);
    if (url) window.location.assign(url);
    else setErr(t("The CV could not be opened.", "CV খোলা গেল না।"));
  }

  const links: [string, string | null][] = [
    [t("Joining post", "যোগ দেওয়ার পোস্ট"), e.selection_post_url],
    [t("Demo video", "ডেমো ভিডিও"), e.demo_video_post_url],
    [t("Project files", "প্রজেক্টের ফাইল"), e.project_repo_url],
  ];

  return (
    <article className="card space-y-5 border border-line bg-surface p-5 sm:p-6">
      <div>
        <h3 className="h-display text-lg">{e.student_name || t("No name", "নাম নেই")}</h3>
        <p className="text-sm font-semibold text-primary">{e.track_title}</p>
        <p className="mt-1 break-words text-sm text-muted">
          {[e.student_email, e.whatsapp_number || e.student_phone, e.college, e.degree, e.graduation_year].filter(Boolean).join(", ")}
        </p>
        {e.resume_path && (
          <button type="button" onClick={() => void openCv()} className="mt-2 text-sm font-bold text-primary underline">
            {t("Download CV", "CV নামান")} ({e.resume_filename})
          </button>
        )}
      </div>

      {closed ? (
        <p className="rounded-xl bg-surface2 p-3 text-sm text-muted">{t("Turned down", "নেওয়া হয়নি")}: {e.admin_feedback}</p>
      ) : (
        <StepLine e={e} />
      )}

      {at >= 3 && !closed && (
        <ul className="space-y-1 rounded-xl bg-surface2 p-3 text-sm">
          <li>{t("Added to LinkedIn", "LinkedIn-এ যোগ")}: <b>{e.linkedin_experience_added ? t("yes", "হ্যাঁ") : t("not yet", "এখনও না")}</b></li>
          {links.map(([name, raw]) => {
            const url = webLink(raw);
            return (
              <li key={name} className="break-all">{name}: {url
                ? <a href={url} target="_blank" rel="noopener noreferrer nofollow" className="font-semibold text-primary underline">{url}</a>
                : <span className="text-faint">{t("not yet", "এখনও না")}</span>}</li>
            );
          })}
        </ul>
      )}

      {at <= 3 && !closed && (edit ? (
        <form className="space-y-3 border-t border-line pt-4" onSubmit={(ev) => { ev.preventDefault(); run(() => adminSendProject(e.id, { title, brief, due })); }}>
          <div><label className="field-label" htmlFor={`t${e.id}`}>{t("Project name", "প্রজেক্টের নাম")}</label>
            <input id={`t${e.id}`} className="field-input" maxLength={200} required value={title} onChange={(ev) => setTitle(ev.target.value)} /></div>
          <div><label className="field-label" htmlFor={`b${e.id}`}>{t("Brief. The student reads exactly this.", "ব্রিফ। ছাত্র ঠিক এটাই পড়বে।")}</label>
            <textarea id={`b${e.id}`} className="field-input" rows={12} maxLength={8000} required value={brief} onChange={(ev) => setBrief(ev.target.value)} /></div>
          <div><label className="field-label" htmlFor={`d${e.id}`}>{t("Send it by", "কবের মধ্যে")}</label>
            <input id={`d${e.id}`} type="date" className="field-input" value={due} onChange={(ev) => setDue(ev.target.value)} /></div>
          <button disabled={busy} className="btn btn-primary w-full !py-2.5 !text-sm">
            {at <= 1 ? t("Verify and send the project", "যাচাই করে প্রজেক্ট পাঠান") : t("Save the brief", "ব্রিফ রাখুন")}
          </button>
        </form>
      ) : (
        <button type="button" onClick={() => setEdit(true)} className="btn btn-ghost !py-2 !text-sm">{t("Change the brief", "ব্রিফ বদলান")}</button>
      ))}

      {(at === 4 || at <= 1) && !closed && (
        <div className="space-y-3 border-t border-line pt-4">
          <label className="field-label" htmlFor={`n${e.id}`}>{at === 4 ? t("Your note to the student", "ছাত্রকে আপনার কথা") : t("Reason, if you turn them down", "না নিলে কারণ")}</label>
          <textarea id={`n${e.id}`} className="field-input" rows={2} maxLength={2000} value={note} onChange={(ev) => setNote(ev.target.value)} />
          <div className="flex flex-wrap gap-2">
            {at === 4 ? (
              <>
                <button type="button" disabled={busy} className="btn btn-primary !py-2 !text-sm"
                  onClick={() => window.confirm(t(`Give ${e.student_name ?? "this student"} the certificate? This cannot be taken back here.`, `${e.student_name ?? ""}-কে সার্টিফিকেট দেবেন? এখান থেকে ফেরানো যাবে না।`)) && run(() => adminReviewEnrollment(e.id, "approve", note))}>
                  {t("Approve and give the certificate", "পাশ করে সার্টিফিকেট দিন")}
                </button>
                <button type="button" disabled={busy} className="btn btn-ghost !py-2 !text-sm" onClick={() => run(() => adminReviewEnrollment(e.id, "request_changes", note))}>
                  {t("Ask for a change", "বদলাতে বলুন")}
                </button>
              </>
            ) : (
              <button type="button" disabled={busy} className="btn btn-ghost !py-2 !text-sm" onClick={() => run(() => adminTurnDown(e.id, note))}>{t("Turn down", "নেব না")}</button>
            )}
          </div>
        </div>
      )}

      {e.certificate_code && <p className="rounded-xl bg-ok-soft p-3 text-sm font-semibold text-ok">{e.certificate_code}, {e.lor_code}</p>}
      {err && <p role="alert" className="text-sm font-semibold text-crit">{err}</p>}
    </article>
  );
}
