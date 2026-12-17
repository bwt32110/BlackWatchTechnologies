import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/data";
import { trackBySlug } from "@/lib/internshipData";
import type { InternshipEnrollment, Profile } from "@/lib/types";
import { StudentDashboardView } from "@/components/StudentDashboardView";

export const dynamic = "force-dynamic";

export default async function StudentDashboardPage({
  searchParams,
}: {
  searchParams: { enroll?: string };
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/student/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single<Profile>();

  // If they arrived with ?enroll=<slug> and have no active internship yet, auto-enroll them
  if (searchParams?.enroll) {
    const track = trackBySlug(searchParams.enroll);
    if (track) {
      const { data: activeRows } = await supabase
        .from("internship_enrollments")
        .select("id")
        .eq("user_id", user.id)
        .in("status", ["enrolled", "in_progress", "submitted"])
        .limit(1);

      if (!activeRows || activeRows.length === 0) {
        await supabase.from("internship_enrollments").insert({
          user_id: user.id,
          track_slug: track.slug,
          track_title: track.title.en,
          duration_weeks: track.durationWeeks,
          status: "enrolled",
        });
      }
    }
  }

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
      isAdmin={isAdminEmail(user.email)}
      enrollments={(enrollments ?? []) as InternshipEnrollment[]}
    />
  );
}
