import { redirect } from "next/navigation";
import { requireUser, isAdmin } from "@/lib/access";
import type { InternshipEnrollment, Profile, Project } from "@/lib/types";
import { AdminHome } from "@/look/AdminHome";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin", robots: { index: false } };

export default async function Page() {
  const { supabase, user } = await requireUser("/login", "/admin");
  if (!(await isAdmin(supabase))) redirect("/dashboard");

  const newest = { ascending: false };
  const [projects, enrollments, people] = await Promise.all([
    supabase.from("projects").select("*").order("created_at", newest),
    supabase.from("internship_enrollments").select("*").order("created_at", newest),
    supabase.from("profiles").select("*").order("created_at", newest),
  ]);
  if (projects.error || enrollments.error || people.error) throw new Error("The admin lists could not be read.");

  const all = people.data as Profile[];
  const byId = new Map(all.map((p) => [p.id, p]));
  return (
    <AdminHome
      name={byId.get(user.id)?.full_name || user.email || "Admin"}
      people={all}
      projects={(projects.data as Project[]).map((p) => {
        const who = byId.get(p.user_id);
        return { ...p, contact_name: who?.full_name, contact_email: who?.email, contact_phone: who?.phone, company: who?.company };
      })}
      enrollments={(enrollments.data as InternshipEnrollment[]).map((e) => {
        const who = byId.get(e.user_id);
        return { ...e, student_name: who?.full_name, student_email: who?.email, student_phone: who?.phone };
      })}
    />
  );
}
