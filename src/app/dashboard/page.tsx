import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/data";
import { DashboardView } from "@/components/DashboardView";
import type { Project } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles").select("full_name").eq("id", user.id).single();

  const { data: projects } = await supabase
    .from("projects").select("*").eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const fullName = profile?.full_name || user.email || "";
  const firstName = fullName.split(" ")[0] || fullName;

  return (
    <DashboardView
      fullName={fullName}
      firstName={firstName}
      isAdmin={isAdminEmail(user.email)}
      projects={(projects ?? []) as Project[]}
    />
  );
}
