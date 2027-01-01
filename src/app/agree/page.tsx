import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/safe";
import { Agree } from "@/look/Legal";

export const metadata = { title: "Before you start" };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string; missing?: string; failed?: string }> }) {
  const q = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return <Agree next={safeNext(q.next)} problem={q.missing ? "missing" : q.failed ? "failed" : ""} />;
}
