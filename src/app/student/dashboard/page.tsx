import { requireUser, isAdmin } from "@/lib/access";
import { trackBySlug } from "@/lib/internshipData";
import type { InternshipEnrollment, Profile } from "@/lib/types";
import { StudentDashboardView } from "@/components/StudentDashboardView";

export const dynamic = "force-dynamic";

export default async function StudentDashboardPage({ searchParams }: { searchParams: Promise<{ enroll?: string }> }) {
  const wanted = trackBySlug(String((await searchParams).enroll ?? ""))?.slug;
  const { supabase, user } = await requireUser("/student/login", wanted ? `/student/dashboard?enroll=${wanted}` : "/student/dashboard");

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single<Profile>();

  const { data: enrollments } = await supabase
    .from("internship_enrollments")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const name =
    profile?.full_name ||
    (user.user_metadata?.full_name as string | undefined) ||
    user.email ||
    "Student";

  return (
    <StudentDashboardView
      name={name}
      isAdmin={await isAdmin(supabase)}
      wanted={wanted}
      enrollments={(enrollments ?? []) as InternshipEnrollment[]}
    />
  );
}
