"use server";

import { createClient } from "@/lib/supabase/server";
import { serviceByKey, isAdminEmail } from "@/lib/data";
import { revalidatePath } from "next/cache";

/** Errors are returned as codes so the client can show them in the user's language. */
export type Result = { ok: boolean; code?: string };

// ── Client: submit a new project request ───────────────────────────
export async function createProject(formData: FormData): Promise<Result> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, code: "NOT_SIGNED_IN" };

  const serviceKey = String(formData.get("service") || "");
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const service = serviceByKey(serviceKey);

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
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !isAdminEmail(user.email)) return { ok: false, code: "NOT_AUTHORISED" };

  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "");
  const quoted_price = String(formData.get("quoted_price") || "").trim() || null;
  const admin_notes = String(formData.get("admin_notes") || "").trim() || null;

  if (!id) return { ok: false, code: "MISSING_ID" };

  const { error } = await supabase
    .from("projects")
    .update({ status, quoted_price, admin_notes })
    .eq("id", id);

  if (error) return { ok: false, code: "GENERIC" };
  revalidatePath("/admin");
  return { ok: true };
}
