import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { SiteShell } from "@/components/site/SiteShell";
import { ServicesView } from "@/components/site/views/ServicesView";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Services — BlackWatch Technologies" };

export default async function Page() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return (
    <SiteShell signedIn={!!user}>
      <ServicesView />
    </SiteShell>
  );
}
