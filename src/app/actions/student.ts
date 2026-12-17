"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/data";
import { trackBySlug } from "@/lib/internshipData";

const ACTIVE_STATUSES = ["enrolled", "in_progress", "submitted"] as const;

export async function enrollInInternship(
  trackSlug: string,
  details?: {
    whatsappNumber?: string;
    college?: string;
    degree?: string;
    graduationYear?: string;
    resumeFilename?: string;
    alternateTrackSlug?: string;
  }
) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not signed in." };

  const primaryTrack = trackBySlug(trackSlug);
  if (!primaryTrack) return { ok: false, error: "Invalid internship track." };

  let chosenTrack = primaryTrack;
  if (primaryTrack.seatsRemaining <= 0) {
    if (details?.alternateTrackSlug) {
      const alt = trackBySlug(details.alternateTrackSlug);
      if (!alt || alt.seatsRemaining <= 0) {
        return { ok: false, error: "Selected alternative program is also full. Please pick an available track." };
      }
      chosenTrack = alt;
    } else {
      return {
        ok: false,
        error: `${primaryTrack.title.en} seats are currently full. Please opt for an available alternative program.`,
      };
    }
  }

  // Enforce single active internship rule at application layer (DB also has partial unique index)
  const { data: activeRows } = await supabase
    .from("internship_enrollments")
    .select("id, track_title, status")
    .eq("user_id", user.id)
    .in("status", [...ACTIVE_STATUSES])
    .limit(1);

  if (activeRows && activeRows.length > 0) {
    return {
      ok: false,
      error: `You already have an active internship (${activeRows[0].track_title}). Only 1 active internship is allowed at a time so your certificate remains valid.`,
    };
  }

  const { error } = await supabase.from("internship_enrollments").insert({
    user_id: user.id,
    track_slug: chosenTrack.slug,
    track_title: chosenTrack.title.en,
    category: chosenTrack.category,
    duration_weeks: chosenTrack.durationWeeks,
    whatsapp_number: details?.whatsappNumber?.trim() || null,
    college: details?.college?.trim() || null,
    degree: details?.degree?.trim() || null,
    graduation_year: details?.graduationYear?.trim() || null,
    resume_filename: details?.resumeFilename?.trim() || null,
    alternate_track_slug: details?.alternateTrackSlug || null,
    status: "enrolled",
  });

  if (error) {
    if (error.code === "23505") {
      return {
        ok: false,
        error: "You already have an active internship in progress. Complete it before enrolling in another.",
      };
    }
    return { ok: false, error: error.message };
  }

  revalidatePath("/student/dashboard");
  return { ok: true };
}

export async function submitInternshipProof(
  enrollmentId: string,
  payload: {
    linkedin_experience_added: boolean;
    selection_post_url: string;
    demo_video_post_url: string;
    project_repo_url: string;
  }
) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not signed in." };

  const selectionUrl = payload.selection_post_url.trim();
  const demoUrl = payload.demo_video_post_url.trim();
  const repoUrl = payload.project_repo_url.trim();

  const readyForReview =
    payload.linkedin_experience_added &&
    selectionUrl.startsWith("http") &&
    demoUrl.startsWith("http");

  const { error } = await supabase
    .from("internship_enrollments")
    .update({
      linkedin_experience_added: payload.linkedin_experience_added,
      selection_post_url: selectionUrl || null,
      demo_video_post_url: demoUrl || null,
      project_repo_url: repoUrl || null,
      status: readyForReview ? "submitted" : "in_progress",
    })
    .eq("id", enrollmentId)
    .eq("user_id", user.id);

  if (error) return { ok: false, error: error.message };

  revalidatePath("/student/dashboard");
  revalidatePath("/admin");
  return { ok: true, submitted: readyForReview };
}

export async function adminReviewEnrollment(
  enrollmentId: string,
  action: "approve" | "request_changes",
  feedback: string
) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !isAdminEmail(user.email)) {
    return { ok: false, error: "Unauthorized." };
  }

  if (action === "request_changes") {
    const { error } = await supabase
      .from("internship_enrollments")
      .update({
        status: "in_progress",
        admin_feedback: feedback.trim() || "Please update your LinkedIn proof or demo video link.",
      })
      .eq("id", enrollmentId);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/admin");
    revalidatePath("/student/dashboard");
    return { ok: true };
  }

  // Generate deterministic unique MSME Certificate + LOR codes
  const shortId = enrollmentId.replace(/-/g, "").slice(0, 8).toUpperCase();
  const year = new Date().getFullYear();
  const certificateCode = `BW-CERT-${year}-${shortId}`;
  const lorCode = `BW-LOR-${year}-${shortId}`;

  const { error } = await supabase
    .from("internship_enrollments")
    .update({
      status: "completed",
      certificate_code: certificateCode,
      lor_code: lorCode,
      issued_at: new Date().toISOString(),
      admin_feedback: feedback.trim() || "Approved! MSME Certificate and LOR issued.",
    })
    .eq("id", enrollmentId);

  if (error) return { ok: false, error: error.message };

  revalidatePath("/admin");
  revalidatePath("/student/dashboard");
  return { ok: true, certificateCode, lorCode };
}
