"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

/** "from" only picks which log-in page to show next. */
export async function signOut(from?: string) {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect(from === "student" ? "/student/login" : "/login");
}
