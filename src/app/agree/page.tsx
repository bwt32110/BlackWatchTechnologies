import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/safe";
import { AgreeView } from "./view";

export const dynamic = "force-dynamic";

export default async function AgreePage({ searchParams }: { searchParams: Promise<{ next?: string; missing?: string; failed?: string }> }) {
  const q = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return <AgreeView next={safeNext(q.next)} problem={q.missing ? "missing" : q.failed ? "failed" : ""} />;
}
