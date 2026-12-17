import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAdminEmail, serviceByKey } from "@/lib/data";
import { DashboardView } from "@/components/DashboardView";
import type { Project } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: {
    demo?: string;
    service?: string;
    name?: string;
    phone?: string;
    notes?: string;
  };
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Auto-create demo booking when returning from Google OAuth with ?demo=1
  if (searchParams?.demo === "1" && searchParams?.service) {
    const svc = serviceByKey(searchParams.service) ?? serviceByKey("erp")!;
    const clientName = searchParams.name?.trim() || (user.user_metadata?.full_name as string) || "";
    const clientPhone = searchParams.phone?.trim() || "";

    if (clientName || clientPhone) {
      await supabase
        .from("profiles")
        .update({
          ...(clientName ? { full_name: clientName } : {}),
          ...(clientPhone ? { phone: clientPhone } : {}),
        })
        .eq("id", user.id);
    }

    await supabase.from("projects").insert({
      user_id: user.id,
      service: svc.key,
      title: `Free Demo Request — ${svc.name.en}`,
      description:
        searchParams.notes?.trim() ||
        `Google-verified demo booking${clientName ? ` by ${clientName}` : ""}${clientPhone ? ` (${clientPhone})` : ""}. 12-hour callback SLA active.`,
      budget_range: svc.price.en,
      status: "demo_scheduled",
    });

    redirect("/dashboard");
  }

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
      isAdmin={isAdminEmail(user.email)}
      projects={(projects ?? []) as Project[]}
    />
  );
}
