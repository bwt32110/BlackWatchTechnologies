import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { SiteShell } from "@/components/site/SiteShell";
import { WorkView } from "@/components/site/views/WorkView";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Work — BlackWatch Technologies" };

export default async function Page() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return (
    <SiteShell signedIn={!!user}>
      <WorkView />
    </SiteShell>
  );
}
