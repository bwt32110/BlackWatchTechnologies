"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LEGAL_VERSION } from "@/lib/legal";
import { safeNext } from "@/lib/safe";

export async function acceptLegal(form: FormData) {
  const next = safeNext(String(form.get("next") ?? ""));
  if (form.get("agree") !== "yes") redirect(`/agree?next=${encodeURIComponent(next)}&missing=1`);
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { error } = await supabase.from("legal_consents").insert({ user_id: user.id, version: LEGAL_VERSION });
  if (error && error.code !== "23505") redirect(`/agree?next=${encodeURIComponent(next)}&failed=1`);
  redirect(next);
}
