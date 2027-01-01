import { requireUser, isAdmin } from "@/lib/access";
import type { InternshipEnrollment } from "@/lib/types";
import { findCourse } from "@/look/courses";
import { StudentHome } from "@/look/StudentHome";

export const dynamic = "force-dynamic";
export const metadata = { title: "My course" };

export default async function Page({ searchParams }: { searchParams: Promise<{ course?: string; enroll?: string }> }) {
  const q = await searchParams;
  const course = findCourse(String(q.course ?? q.enroll ?? ""))?.slug;
  const { supabase, user } = await requireUser("/student/login", course ? `/student/dashboard?course=${course}` : "/student/dashboard");
  const { data: profile } = await supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle();
  const { data: enrollments, error } = await supabase.from("internship_enrollments").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
  if (error) throw new Error("Your course could not be read.");

  return (
    <StudentHome
      name={profile?.full_name || (user.user_metadata?.full_name as string) || user.email || "Student"}
      isAdmin={await isAdmin(supabase)}
      course={course}
      enrollments={enrollments as InternshipEnrollment[]}
    />
  );
}
