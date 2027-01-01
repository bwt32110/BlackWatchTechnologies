import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { SiteShell } from "@/components/site/SiteShell";
import { HiringView } from "@/components/site/views/HiringView";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Hiring — BlackWatch Technologies" };

export default async function Page() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return (
    <SiteShell signedIn={!!user}>
      <HiringView />
    </SiteShell>
  );
}
