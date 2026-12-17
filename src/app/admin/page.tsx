import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/data";
import { AdminView } from "@/components/AdminView";
import type { Project, Profile, InternshipEnrollment } from "@/lib/types";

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

  const { data: enrollmentRows } = await supabase
    .from("internship_enrollments").select("*").order("created_at", { ascending: false });

  const projects = (projectRows ?? []) as Project[];
  const enrollments = (enrollmentRows ?? []) as InternshipEnrollment[];

  // Attach contact details from profiles.
  const ids = Array.from(
    new Set([...projects.map((p) => p.user_id), ...enrollments.map((e) => e.user_id)])
  );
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

  const enrichedEnrollments = enrollments.map((e) => {
    const pr = profileMap.get(e.user_id);
    return {
      ...e,
      student_name: pr?.full_name ?? null,
      student_email: pr?.email ?? null,
      student_phone: pr?.phone ?? null,
      college: pr?.company ?? null,
    };
  });

  return (
    <AdminView
      email={user.email || ""}
      projects={enriched}
      enrollments={enrichedEnrollments}
    />
  );
}
