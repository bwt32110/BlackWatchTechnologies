import { requireUser, isAdmin } from "@/lib/access";
import { DashboardView } from "@/components/DashboardView";
import type { Project } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const { supabase, user } = await requireUser("/login", "/dashboard");

  const { data: profile } = await supabase
    .from("profiles").select("full_name").eq("id", user.id).single();

  const { data: projects } = await supabase
    .from("projects").select("*").eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const fullName = profile?.full_name || (user.user_metadata?.full_name as string) || user.email || "";
  const firstName = fullName.split(" ")[0] || fullName;

  return (
    <DashboardView
      fullName={fullName}
      firstName={firstName}
      isAdmin={await isAdmin(supabase)}
      projects={(projects ?? []) as Project[]}
    />
  );
}
