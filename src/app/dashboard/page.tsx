import { requireUser, isAdmin } from "@/lib/access";
import type { Project } from "@/lib/types";
import { ClientHome } from "@/look/ClientHome";

export const dynamic = "force-dynamic";
export const metadata = { title: "My work" };

export default async function Page({ searchParams }: { searchParams: Promise<{ new?: string }> }) {
  const start = (await searchParams).new === "1";
  const { supabase, user } = await requireUser("/login", start ? "/dashboard?new=1" : "/dashboard");
  const { data: profile } = await supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle();
  const { data: projects, error } = await supabase.from("projects").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
  if (error) throw new Error("Your work could not be read.");

  return (
    <ClientHome
      name={profile?.full_name || (user.user_metadata?.full_name as string) || user.email || ""}
      isAdmin={await isAdmin(supabase)}
      projects={projects as Project[]}
      start={start}
    />
  );
}
