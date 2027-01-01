import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Course } from "@/look/Course";
import { findCourse } from "@/look/courses";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const course = findCourse((await params).slug);
  return course ? { title: course.title.en, description: course.summary.en } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!findCourse(slug)) notFound();

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  let state: "out" | "free" | "busy" = "out";
  if (user) {
    const { data } = await supabase.from("internship_enrollments").select("id").eq("user_id", user.id).in("status", ["enrolled", "in_progress", "submitted"]).limit(1);
    state = data?.length ? "busy" : "free";
  }
  return <Course slug={slug} state={state} />;
}
