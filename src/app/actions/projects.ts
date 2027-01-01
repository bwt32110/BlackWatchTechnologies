"use server";

import { createClient } from "@/lib/supabase/server";
import { findService, STATUSES } from "@/look/services";
import { isAdmin } from "@/lib/access";
import { isUuid, text } from "@/lib/safe";
import { revalidatePath } from "next/cache";

/** Errors are returned as codes so the client can show them in the user's language. */
export type Result = { ok: boolean; code?: string };

// ── Client: submit a new project request ───────────────────────────
export async function createProject(formData: FormData): Promise<Result> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, code: "NOT_SIGNED_IN" };

  const serviceKey = String(formData.get("service") || "");
  const title = text(formData.get("title"), 200);
  const description = text(formData.get("description"), 5000);
  const service = findService(serviceKey);

  if (!service) return { ok: false, code: "CHOOSE_SERVICE" };
  if (!title) return { ok: false, code: "TITLE_REQUIRED" };
  if (description.length < 20) return { ok: false, code: "DESCRIPTION_SHORT" };

  const { error } = await supabase.from("projects").insert({
    user_id: user.id,
    service: service.key,
    title,
    description,
    budget_range: service.price.en,
    status: "new",
  });

  if (error) return { ok: false, code: "GENERIC" };
  revalidatePath("/dashboard");
  return { ok: true };
}

// ── Admin: update status / quote / notes on a project ──────────────
export async function updateProject(formData: FormData): Promise<Result> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !(await isAdmin(supabase))) return { ok: false, code: "NOT_AUTHORISED" };

  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "");
  const quoted_price = text(formData.get("quoted_price"), 60) || null;
  const admin_notes = text(formData.get("admin_notes"), 5000) || null;

  if (!isUuid(id) || !STATUSES.some((x) => x.key === status)) return { ok: false, code: "MISSING_ID" };

  const { error } = await supabase
    .from("projects")
    .update({ status, quoted_price, admin_notes })
    .eq("id", id);

  if (error) return { ok: false, code: "GENERIC" };
  revalidatePath("/admin");
  return { ok: true };
}

// ── Client: submit final delivery feedback ─────────────────────────
export async function submitClientFeedback(payload: {
  projectId: string;
  rating: number;
  feedback: string;
}): Promise<Result> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, code: "NOT_SIGNED_IN" };

  if (!isUuid(payload.projectId)) return { ok: false, code: "MISSING_ID" };
  const { error } = await supabase
    .from("projects")
    .update({
      client_rating: Math.min(5, Math.max(1, Math.round(Number(payload.rating)) || 5)),
      client_feedback: text(payload.feedback, 2000),
    })
    .eq("id", payload.projectId)
    .eq("user_id", user.id);

  if (error) return { ok: false, code: "GENERIC" };
  revalidatePath("/dashboard");
  revalidatePath("/admin");
  return { ok: true };
}
