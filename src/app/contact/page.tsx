import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { SiteShell } from "@/components/site/SiteShell";
import { ContactView } from "@/components/site/views/ContactView";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Contact — BlackWatch Technologies" };

export default async function Page() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return (
    <SiteShell signedIn={!!user}>
      <ContactView signedIn={!!user} />
    </SiteShell>
  );
}
