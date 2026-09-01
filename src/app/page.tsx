import { createClient } from "@/lib/supabase/server";
import { SiteShell } from "@/components/site/SiteShell";
import { HomeView } from "@/components/site/views/HomeView";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return (
    <SiteShell signedIn={!!user}>
      <HomeView />
    </SiteShell>
  );
}
