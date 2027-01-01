"use server";

import { randomBytes, randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isAdmin } from "@/lib/access";
import { trackBySlug } from "@/lib/internshipData";
import { checkPdf, isUuid, MAX_CV_BYTES, text, webLink } from "@/lib/safe";

type Result = { ok: boolean; error?: string; submitted?: boolean; certificateCode?: string; lorCode?: string };
const ACTIVE_STATUSES = ["enrolled", "in_progress", "submitted"];
const fail = (error: string): Result => ({ ok: false, error });
const SIGN_IN = "Log in first.";
const TRY_AGAIN = "That did not save. Try again.";

const refresh = () => { revalidatePath("/student/dashboard"); revalidatePath("/admin"); };

// ── Student: apply for a course, with a CV if there is one ─────────
export async function enrollInInternship(form: FormData): Promise<Result> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return fail(SIGN_IN);

  let track = trackBySlug(text(form.get("track"), 80));
  if (!track) return fail("Pick a course.");
  const alternate = trackBySlug(text(form.get("alternate"), 80));
  if (track.seatsRemaining <= 0) {
    if (!alternate || alternate.seatsRemaining <= 0) return fail(`${track.title.en} is full. Pick another course.`);
    track = alternate;
  }

  const { data: active } = await supabase.from("internship_enrollments").select("track_title").eq("user_id", user.id).in("status", ACTIVE_STATUSES).limit(1);
  if (active?.length) return fail(`You already have a course running (${active[0].track_title}). Finish it first.`);

  let resume_path: string | null = null;
  let resume_filename: string | null = null;
  const cv = form.get("cv");
  if (cv instanceof File && cv.size > 0) {
    if (cv.size > MAX_CV_BYTES) return fail("The CV is too big. Keep it under 4 MB.");
    const bytes = new Uint8Array(await cv.arrayBuffer());
    const check = checkPdf(bytes);
    if (check === "unsafe") return fail("This PDF has scripts or other files inside. Save it again as a plain PDF.");
    if (check !== "ok") return fail("Send the CV as a PDF file.");
    // Our own name for the file: the sender's name is never used as an address.
    resume_path = `${user.id}/${randomUUID()}.pdf`;
    const { error } = await supabase.storage.from("resumes").upload(resume_path, bytes, { contentType: "application/pdf", upsert: false });
    if (error) return fail("The CV did not upload. Try again.");
    resume_filename = text(cv.name, 120).replace(/[^\p{L}\p{M}\p{N} ._()-]/gu, "_") || "CV.pdf";
  }

  const { error } = await supabase.from("internship_enrollments").insert({
    user_id: user.id,
    track_slug: track.slug,
    track_title: track.title.en,
    category: track.category,
    duration_weeks: track.durationWeeks,
    whatsapp_number: text(form.get("whatsapp"), 30) || null,
    college: text(form.get("college"), 160) || null,
    degree: text(form.get("degree"), 120) || null,
    graduation_year: text(form.get("graduationYear"), 4) || null,
    alternate_track_slug: alternate?.slug ?? null,
    resume_filename,
    resume_path,
  });
  if (error) {
    if (resume_path) await supabase.storage.from("resumes").remove([resume_path]);
    return fail(error.code === "23505" ? "You already have a course running. Finish it first." : TRY_AGAIN);
  }
  refresh();
  return { ok: true };
}

// ── Student: save or send the work ─────────────────────────────────
export async function submitInternshipProof(
  enrollmentId: string,
  p: { linkedin_experience_added: boolean; selection_post_url: string; demo_video_post_url: string; project_repo_url: string },
  send: boolean,
): Promise<Result> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return fail(SIGN_IN);
  if (!isUuid(enrollmentId)) return fail(TRY_AGAIN);

  const links = { selection_post_url: webLink(p.selection_post_url), demo_video_post_url: webLink(p.demo_video_post_url), project_repo_url: webLink(p.project_repo_url) };
  for (const k of Object.keys(links) as (keyof typeof links)[]) {
    if (text(p[k], 500) && !links[k]) return fail("A link starts with https://");
  }
  const added = p.linkedin_experience_added === true;
  if (send && !(added && links.selection_post_url && links.demo_video_post_url)) return fail("Finish all three first.");

  const { data, error } = await supabase
    .from("internship_enrollments")
    .update({ ...links, linkedin_experience_added: added, status: send ? "submitted" : "in_progress" })
    .eq("id", enrollmentId).eq("user_id", user.id).select("id");
  if (error || !data?.length) return fail(TRY_AGAIN);
  refresh();
  return { ok: true, submitted: send };
}

async function admin() {
  const supabase = await createClient();
  return (await isAdmin(supabase)) ? supabase : null;
}

// ── Admin: the student is checked, and gets a project ──────────────
export async function adminSendProject(enrollmentId: string, p: { title: string; brief: string; due: string }): Promise<Result> {
  const supabase = await admin();
  if (!supabase) return fail("Only an admin can do this.");
  const title = text(p.title, 200), brief = text(p.brief, 8000), due = /^\d{4}-\d{2}-\d{2}$/.test(p.due) ? p.due : null;
  if (!isUuid(enrollmentId) || !title || brief.length < 40) return fail("Write the project's name and a brief of a few lines.");

  const { data: row } = await supabase.from("internship_enrollments").select("status, verified_at").eq("id", enrollmentId).maybeSingle();
  if (!row || !["enrolled", "in_progress"].includes(row.status)) return fail("This one cannot be changed now.");
  const now = new Date().toISOString();
  const { error } = await supabase.from("internship_enrollments")
    .update({ verified_at: row.verified_at ?? now, project_title: title, project_brief: brief, project_due: due, brief_sent_at: now, status: "in_progress" })
    .eq("id", enrollmentId);
  if (error) return fail(TRY_AGAIN);
  refresh();
  return { ok: true };
}

export async function adminTurnDown(enrollmentId: string, reason: string): Promise<Result> {
  const supabase = await admin();
  if (!supabase) return fail("Only an admin can do this.");
  const why = text(reason, 2000);
  if (!isUuid(enrollmentId) || !why) return fail("Write the reason. The student sees it.");
  const { data, error } = await supabase.from("internship_enrollments").update({ status: "cancelled", admin_feedback: why })
    .eq("id", enrollmentId).in("status", ["enrolled", "in_progress"]).select("id");
  if (error || !data?.length) return fail(TRY_AGAIN);
  refresh();
  return { ok: true };
}

// ── Admin: the work is good, or needs a change ─────────────────────
export async function adminReviewEnrollment(enrollmentId: string, action: "approve" | "request_changes", feedback: string): Promise<Result> {
  const supabase = await admin();
  if (!supabase) return fail("Only an admin can do this.");
  if (!isUuid(enrollmentId)) return fail(TRY_AGAIN);
  const note = text(feedback, 2000);
  const only = () => "This one has not been sent for review.";

  if (action === "request_changes") {
    if (!note) return fail("Write what to change. The student sees it.");
    const { data, error } = await supabase.from("internship_enrollments").update({ status: "in_progress", admin_feedback: note })
      .eq("id", enrollmentId).eq("status", "submitted").select("id");
    if (error) return fail(TRY_AGAIN);
    if (!data.length) return fail(only());
    refresh();
    return { ok: true };
  }

  // Random, so nobody can guess another student's code.
  const tail = randomBytes(5).toString("hex").toUpperCase(), year = new Date().getFullYear();
  const certificateCode = `BW-CERT-${year}-${tail}`, lorCode = `BW-LOR-${year}-${tail}`;
  const { data, error } = await supabase.from("internship_enrollments")
    .update({ status: "completed", certificate_code: certificateCode, lor_code: lorCode, issued_at: new Date().toISOString(), admin_feedback: note || null })
    .eq("id", enrollmentId).eq("status", "submitted").select("id");
  if (error) return fail(TRY_AGAIN);
  if (!data.length) return fail(only());
  refresh();
  return { ok: true, certificateCode, lorCode };
}

/** A link to one CV that works for a minute, always as a download. */
export async function adminCvLink(enrollmentId: string): Promise<{ url?: string }> {
  const supabase = await admin();
  if (!supabase || !isUuid(enrollmentId)) return {};
  const { data: row } = await supabase.from("internship_enrollments").select("resume_path").eq("id", enrollmentId).maybeSingle();
  if (!row?.resume_path) return {};
  const { data } = await supabase.storage.from("resumes").createSignedUrl(row.resume_path, 60, { download: "CV.pdf" });
  return { url: data?.signedUrl };
}
