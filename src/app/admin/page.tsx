import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/data";
import { AdminView } from "@/components/AdminView";
import type { Project, Profile } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  if (!isAdminEmail(user.email)) redirect("/dashboard");

  const { data: projectRows } = await supabase
    .from("projects").select("*").order("created_at", { ascending: false });

  const projects = (projectRows ?? []) as Project[];

  // Attach contact details from profiles.
  const ids = Array.from(new Set(projects.map((p) => p.user_id)));
  const profileMap = new Map<string, Profile>();
  if (ids.length) {
    const { data: profs } = await supabase.from("profiles").select("*").in("id", ids);
    (profs as Profile[] | null)?.forEach((pr) => profileMap.set(pr.id, pr));
  }

  const enriched = projects.map((p) => {
    const pr = profileMap.get(p.user_id);
    return {
      ...p,
      contact_name: pr?.full_name ?? null,
      contact_email: pr?.email ?? null,
      contact_phone: pr?.phone ?? null,
      company: pr?.company ?? null,
    };
  });

  return <AdminView email={user.email || ""} projects={enriched} />;
}
